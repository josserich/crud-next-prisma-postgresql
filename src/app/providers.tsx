"use client";

import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { ProductProvider } from "@/src/contextts/context-product";
import { SocketProvider } from "@/src/contextts/context-socket";

interface ProviderProps {
  children: ReactNode;
}

const Providers = ({ children }: ProviderProps) => {
  return (
    <SessionProvider>
      <SocketProvider>
        <ProductProvider>{children}</ProductProvider>
      </SocketProvider>
    </SessionProvider>
  );
};
export default Providers;
