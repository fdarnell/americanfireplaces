import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function FlameMark(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 3c1 6-3.5 8.5-6 12.5C11.5 19.5 11 23 12.5 27 8 24.5 5.5 20 6.5 15 4 18 3 22 3.5 25.5 5 33 12 37.5 20 37.5S35 33 36.5 25.5C37.5 20 34.5 13 29 9.5c1.5 4-.5 6.5-2.5 8C27.5 12 25 6 20 3Z"
        fill="url(#flame-mark-gradient)"
      />
      <path
        d="M20 21c.5 3-1.8 4.2-3 6.2-1.2 2-1 4.3.5 6.3 4.5 1.5 9-1.5 9.5-5.5.4-3.2-2.5-6-7-7Z"
        fill="#0E0B09"
        opacity=".55"
      />
      <defs>
        <linearGradient
          id="flame-mark-gradient"
          x1="20"
          y1="3"
          x2="20"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F6BE6E" />
          <stop offset=".55" stopColor="#F0A34B" />
          <stop offset="1" stopColor="#E8501F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true" {...stroke} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.7} aria-hidden="true" {...stroke} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.7} aria-hidden="true" {...stroke} {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.7} aria-hidden="true" {...stroke} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function Campfire(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.7} aria-hidden="true" {...stroke} {...props}>
      <path d="M8 3c-2 3.5-5 5-5 9a9 9 0 0 0 18 0c0-4-3-5.5-5-9M12 22a4 4 0 0 0 4-4c0-2.5-2-3.5-4-6.5-2 3-4 4-4 6.5a4 4 0 0 0 4 4Z" />
    </svg>
  );
}

export function Fireplace(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.6} aria-hidden="true" {...stroke} {...props}>
      <path d="M12 2c.7 3.5-2 5-3.5 7.5S7 15 8.5 17.5c-3-1.5-4.5-4.5-4-8-1.5 2-2.5 4.5-2 7C3.5 21 7.5 23 12 23s8.5-2 9.5-6.5c.5-3.5-1.5-8-5-10.5 1 2.5-.5 4-1.5 5C15.5 7.5 14.5 4 12 2Z" />
    </svg>
  );
}

export function Stove(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.6} aria-hidden="true" {...stroke} {...props}>
      <rect x="5" y="8" width="14" height="12" rx="2" />
      <path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M12 12v4M9 20v2M15 20v2" />
    </svg>
  );
}

export function Insert(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.6} aria-hidden="true" {...stroke} {...props}>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <rect x="7" y="10" width="10" height="10" rx="1" />
      <path d="M3 6l4 4M21 6l-4 4" />
    </svg>
  );
}

export function Mantel(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.6} aria-hidden="true" {...stroke} {...props}>
      <path d="M2 8h20M4 8v-2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M6 8v13M18 8v13M6 21h12" />
    </svg>
  );
}

export function Stone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.6} aria-hidden="true" {...stroke} {...props}>
      <path d="M3 21h18M4 21V10l4-3v14M8 21V7l5-4 7 5v13M13 21v-5h3v5" />
    </svg>
  );
}

export function Grill(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth={1.6} aria-hidden="true" {...stroke} {...props}>
      <path d="M3 10h18M5 10a7 7 0 0 1 14 0M12 3v2M12 10v4a2 2 0 0 0 2 2h1M7 21l1.5-5M17 21l-1.5-5" />
    </svg>
  );
}
