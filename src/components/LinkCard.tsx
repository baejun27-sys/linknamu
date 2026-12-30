"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // sendBeacon은 페이지를 떠나도 전송되고, 실패해도 링크 이동을 막지 않습니다.
  const trackClick = () => {
    navigator.sendBeacon(`/api/clicks/${link.id}`);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      onAuxClick={(event) => {
        // 마우스 가운데 버튼으로 새 탭을 여는 경우
        if (event.button === 1) trackClick();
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
      <span aria-hidden="true" className="text-accent">
        ↗
      </span>
    </a>
  );
}
