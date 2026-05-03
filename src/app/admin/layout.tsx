"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

type AdminLayoutProps = {
  children: ReactNode;
};

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/");
    }
  }, [session, status]);
  if (status === "loading") {
    return (
      <div className="flex w-full h-screen bg-slate-200">
        <div className="m-auto text-3xl">Loading</div>
      </div>
    );
  }
  return <>{children}</>;
};
export default AdminLayout;
