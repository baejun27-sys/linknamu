"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onTrackClick: (id: string) => void;
};

export default function LinkCard({ link, count, onTrackClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onTrackClick(link.id)}
      onAuxClick={(event) => {
        // 마우스 가운데 버튼으로 새 탭을 여는 경우
        if (event.button === 1) onTrackClick(link.id);
      }}
      className="flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-3 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="min-w-0">
        <span className="block font-semibold">{link.title}</span>
        {link.description && (
          <span className="block break-keep text-sm text-muted">
            {link.description}
          </span>
        )}
      </span>
      <span className="flex shrink-0 items-center gap-3">
        <span className="text-xs tabular-nums text-muted">{count}회</span>
        <span aria-hidden="true" className="text-accent">
          ↗
        </span>
      </span>
    </a>
  );
}
