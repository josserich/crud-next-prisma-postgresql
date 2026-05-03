`"use client"`;
import type { Metadata } from "next";
import "./globals.css";
import { Montserrat } from "next/font/google";
import { ReactNode } from "react";
import Providers from "@/src/app/providers";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600"], // array
});

export const metadata: Metadata = {
  title: "crud-auth-complete-nextjs",
  description:
    "Tutorial CRUD product + AUTH google provider with fullstack nextjs and supabase as backend services by Josse Surya Pinem",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body className={montserrat.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
