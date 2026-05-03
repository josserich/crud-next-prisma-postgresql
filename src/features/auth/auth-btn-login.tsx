"use client";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "next-auth/react";

const AuthBtnLogin = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const handleLogin = async () => {
    setLoading(true);
    await signIn("google", { redirectTo: "/admin" });
  };
  return (
    <button
      className={`flex gap-2 border p-4 border-slate-400 rounded ${loading ? "opacity-30 cursor-not-allowed" : "opacity-100 cursor-pointer"}`}
      onClick={handleLogin}
      disabled={loading}
    >
      <FcGoogle className="text-3xl" />
      <div>Login With Google</div>
    </button>
  );
};

export default AuthBtnLogin;
