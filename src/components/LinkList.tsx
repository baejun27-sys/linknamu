"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 클릭 수는 늘기만 하므로, 응답 순서가 뒤바뀌어도 큰 값을 남기면 최신 값입니다.
function mergeCounts(current: Counts, incoming: Counts): Counts {
  const merged = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<Counts>;
      })
      .then((incoming) => setCounts((current) => mergeCounts(current, incoming)))
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("클릭 수 조회 실패:", error);
        }
      });

    return () => controller.abort();
  }, []);

  // keepalive는 페이지를 떠나도 전송되고, 실패해도 링크 이동을 막지 않습니다.
  const trackClick = async (id: string) => {
    try {
      const response = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { count } = (await response.json()) as { count: number };
      setCounts((current) => mergeCounts(current, { [id]: count }));
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
    }
  };

  return (
    <ul className="mt-12 space-y-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onTrackClick={trackClick}
          />
        </li>
      ))}
    </ul>
  );
}
