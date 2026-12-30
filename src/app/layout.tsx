import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
