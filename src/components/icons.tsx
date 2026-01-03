import type { SVGProps } from 'react';

export function SwiftWingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6.5 12H22" />
      <path d="m2 7 8 5-8 5V7Z" />
      <path d="M11 12 6.5 7" />
    </svg>
  );
}
