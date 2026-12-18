import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-emerald-50 text-stone-900 antialiased">{children}</body>
    </html>
  );
}
