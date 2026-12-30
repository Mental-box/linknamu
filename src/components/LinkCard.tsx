"use client";

import type { LinkItem } from "@/data/profile";

type LinkCardProps = LinkItem & {
  count: number;
  /** 클릭이 기록되면 호출됩니다. 화면의 클릭 수를 바로 1 올리는 데 씁니다. */
  onRecorded: () => void;
};

export default function LinkCard({ id, title, url, count, onRecorded }: LinkCardProps) {
  // 집계에 실패해도 링크 이동은 막지 않습니다.
  const recordClick = () => {
    if (navigator.sendBeacon(`/api/clicks/${id}`)) onRecorded();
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
      className="grid min-h-15 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-5 py-4 text-center font-semibold shadow-[0_8px_24px_-12px_rgb(120_64_36/0.25),inset_0_1px_0_rgb(255_255_255/0.8)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgb(120_64_36/0.32),inset_0_1px_0_rgb(255_255_255/0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay active:translate-y-0 active:bg-white/75 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* 왼쪽 빈 칸은 제목을 정확히 가운데 두기 위한 자리입니다. */}
      <span aria-hidden="true" />
      <span className="min-w-0 break-words">{title}</span>
      <span className="justify-self-end text-xs font-medium tabular-nums text-ink-soft">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
