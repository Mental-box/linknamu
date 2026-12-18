"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 집계에 실패해도 링크 이동은 막지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${id}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick(); // 휠 클릭(새 탭 열기)
      }}
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-stone-300 bg-white px-5 py-4 text-center font-semibold transition-colors hover:border-emerald-800 hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 active:bg-emerald-900 active:text-white"
    >
      <span className="min-w-0 break-words">{title}</span>
    </a>
  );
}
