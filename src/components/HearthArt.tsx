/** Hand-drawn SVG hearth: stone surround, mantel, and a glowing fire. */
export function HearthArt() {
  return (
    <div
      role="img"
      aria-label="Illustration of a glowing hearth framed by a stone fireplace"
      className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-hairline-strong bg-gradient-to-b from-[#191411] to-[#0F0C0A] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
    >
      <svg
        viewBox="0 0 400 460"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
      >
        <rect width="400" height="460" fill="#0F0C0A" />
        <g opacity=".9">
          <rect
            x="48"
            y="60"
            width="304"
            height="340"
            rx="6"
            fill="#1B1613"
            stroke="rgba(246,239,231,.12)"
          />
          <g stroke="rgba(246,239,231,.07)">
            <path d="M48 110h304M48 165h304M48 220h304M48 275h304M48 330h304" />
            <path d="M120 60v50M210 60v50M290 60v50M90 110v55M170 110v55M250 110v55M320 110v55M120 165v55M210 165v55M290 165v55M90 220v55M170 220v55M250 220v55M320 220v55M120 275v55M210 275v55M290 275v55M90 330v70M170 330v70M250 330v70M320 330v70" />
          </g>
        </g>
        <rect
          x="30"
          y="42"
          width="340"
          height="20"
          rx="3"
          fill="#2A211B"
          stroke="rgba(246,239,231,.14)"
        />
        <rect x="108" y="200" width="184" height="152" rx="8" fill="#070504" />
        <rect
          x="108"
          y="200"
          width="184"
          height="152"
          rx="8"
          fill="url(#hearth-fireglow)"
        />
        <rect
          x="108"
          y="200"
          width="184"
          height="152"
          rx="8"
          stroke="rgba(240,163,75,.3)"
        />
        <rect x="138" y="318" width="124" height="12" rx="6" fill="#241812" />
        <rect x="152" y="306" width="96" height="11" rx="5.5" fill="#2E1E14" />
        <g>
          <path
            d="M200 236c4 16-9 22-15 32-6 10-4 22 4 30 4 4 10 6 16 6 14-1 24-12 24-26 0-16-13-24-19-34-4-6-8-8-10-8Z"
            fill="url(#hearth-flame1)"
            opacity=".95"
          />
          <path
            d="M178 268c2 9-5 12-8 18-3 5-2 12 2 16 8 8 22 3 22-9 0-9-7-13-10-18-2-4-5-7-6-7Z"
            fill="url(#hearth-flame2)"
            opacity=".9"
          />
          <path
            d="M224 262c1.5 8-4 11-6.5 15.5-2.5 4.5-2 10 1.5 13.5 7 7 19 2 19-8 0-8-6-11-8.5-15.5-2-3.5-4.5-5.5-5.5-5.5Z"
            fill="url(#hearth-flame2)"
            opacity=".85"
          />
        </g>
        <ellipse cx="200" cy="415" rx="150" ry="26" fill="url(#hearth-floorglow)" />
        <defs>
          <radialGradient id="hearth-fireglow" cx=".5" cy=".95" r="1">
            <stop stopColor="#E8501F" stopOpacity=".55" />
            <stop offset=".5" stopColor="#D96C2C" stopOpacity=".18" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="hearth-flame1"
            x1="200"
            y1="236"
            x2="200"
            y2="304"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F6BE6E" />
            <stop offset=".45" stopColor="#F0A34B" />
            <stop offset="1" stopColor="#E8501F" />
          </linearGradient>
          <linearGradient id="hearth-flame2" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#F6BE6E" />
            <stop offset="1" stopColor="#D9531F" />
          </linearGradient>
          <radialGradient id="hearth-floorglow" cx=".5" cy=".5" r=".5">
            <stop stopColor="#E8501F" stopOpacity=".28" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
