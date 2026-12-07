import type { SVGProps } from "react";

export function AkashLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true" {...props}>
      <path
        d="M15 3C21.6 3 26.2 8.2 25.2 14.8C24.2 21.4 19.6 26.8 13.1 25.8C6.6 24.8 4 18.4 5 11.9C5.9 6.5 9.6 3 15 3Z"
        stroke="url(#ak-blob-grad)"
        strokeWidth="1.6"
      />
      <path
        d="M10.4 19.5L14 10L16.8 16.6M18 10V19.5M18 15L21.5 11.4M19.2 13.8L21.8 19.5"
        stroke="#FAFAFA"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="ak-blob-grad" x1="4" y1="3" x2="26" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
    </svg>
  );
}
