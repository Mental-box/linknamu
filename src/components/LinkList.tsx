"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회로 표시합니다.
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : null))
      .then((data) => {
        if (data) setCounts(data);
      })
      .catch(() => {
        // 불러오지 못하면 0회 표시를 유지합니다.
      });
    return () => controller.abort();
  }, []);

  const increment = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <nav aria-label="링크 목록">
      <ul className="flex flex-col gap-3.5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} count={counts[link.id] ?? 0} onRecorded={() => increment(link.id)} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
