"use client";

import React, { FormEvent, useRef, useState } from "react";
import { FaCheck, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { GiExitDoor } from "react-icons/gi";
import { signOut, useSession } from "next-auth/react";

const AuthModalLogout = () => {
  const { data: session } = useSession();
  const modalRef = useRef<HTMLDialogElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const handleLogout = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await signOut({ redirectTo: "/" });
    setLoading(false);
  };
  return (
    <div>
      {session && (
        <div className="flex p-3 justify-end items-center gap-4">
          <img
            src={session?.user?.image || ""}
            alt={session?.user?.name || ""}
            className="rounded-full h-[40px] w-[40px]"
            referrerPolicy="no-referrer"
          />
          <div
            onClick={() => modalRef.current?.showModal()}
            className="flex gap-3 cursor-pointer"
          >
            <div>{session?.user?.name || ""}</div>
            <FaSignOutAlt className="text-red-500 text-xl" />
          </div>
        </div>
      )}
      <dialog className="modal" ref={modalRef}>
        <form
          className="modal-box p-0 max-h-[85vh] flex flex-col"
          onSubmit={handleLogout}
        >
          <div className="bg-red-500 p-3">
            <div className="text-white text-2xl">Logout</div>
          </div>
          <div className="p-3 text-center">
            <GiExitDoor className="text-center text-8xl text-red-500 inline-block" />
          </div>
          <div className="text-center text-2xl p-3">
            Are you sure wanna to logout ?
          </div>
          <div className="flex justify-center gap-2 p-3">
            <button
              type="button"
              className={`bg-slate-500 flex items-center gap-2 px-3 py-1 rounded  ${loading ? "opacity-30 cursor-not-allowed" : "opacity-100 cursor-pointer"}`}
              onClick={() => modalRef.current?.close()}
              disabled={loading}
            >
              <FaTimes className="text-white text-xl" />
              <div className="text-white text-lg">No</div>
            </button>
            <button
              type="submit"
              className={`bg-red-500 flex items-center gap-2 px-3 py-1 rounded ${loading ? "opacity-30 cursor-not-allowed" : "opacity-100 cursor-pointer"}`}
              disabled={loading}
            >
              <FaCheck className="text-white text-xl" />
              <div className="text-white text-lg">Yes</div>
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
};

export default AuthModalLogout;
