import React from "react";
import { AuthBtnLogin } from "@/src/features/auth";

const Page = () => {
  return (
    <div className="flex w-full h-screen bg-slate-200">
      <div className="m-auto h-[200px] w-[400px] bg-white shadow-md rounded-md p-2 flex">
        <div className="m-auto">
          <div className="text-center text-2xl mb-5">Welcome</div>
          <AuthBtnLogin />
        </div>
      </div>
    </div>
  );
};

export default Page;
