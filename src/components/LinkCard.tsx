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
      className="flex min-h-15 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-5 py-4 text-center font-semibold shadow-[0_8px_24px_-12px_rgb(120_64_36/0.25),inset_0_1px_0_rgb(255_255_255/0.8)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgb(120_64_36/0.32),inset_0_1px_0_rgb(255_255_255/0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay active:translate-y-0 active:bg-white/75 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="min-w-0 break-words">{title}</span>
    </a>
  );
}
