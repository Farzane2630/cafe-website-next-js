import React from "react";
import { cn } from "@/lib/format";

export default function RoasterStamp({
  label = "ROAST & RITUAL · BROOKLYN · EST. 2016 ·",
  center = "R&R",
  className,
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={cn("h-28 w-28 select-none text-accent", className)}
      aria-hidden="true"
    >
      <defs>
        <path
          id="roasterStampCircle"
          d="M 70,70 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
        />
      </defs>
      <circle
        cx="70"
        cy="70"
        r="64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      <circle
        cx="70"
        cy="70"
        r="36"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.45"
      />
      <text
        fill="currentColor"
        fontSize="8.8"
        fontWeight="600"
        letterSpacing="2.4"
        style={{ fontFamily: "var(--font-plus-jakarta-sans), sans-serif" }}
      >
        <textPath href="#roasterStampCircle" startOffset="0%">
          {label}
        </textPath>
      </text>
      <text
        x="70"
        y="76"
        textAnchor="middle"
        fill="currentColor"
        fontSize="18"
        fontWeight="600"
        style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
      >
        {center}
      </text>
    </svg>
  );
}
