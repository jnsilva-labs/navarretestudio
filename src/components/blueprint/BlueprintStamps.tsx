"use client";

/**
 * BlueprintStamps
 *
 * Small architectural stamps that fade in at scroll positions as easter eggs.
 * Uses IntersectionObserver (matching ScrollReveal.tsx pattern) for a one-shot
 * reveal: opacity 0 -> 0.18, scale 0.92 -> 1.
 *
 * Design: double-line rectangular border with centered uppercase text in
 * JetBrains Mono. An SVG feTurbulence filter gives slightly rough "ink stamp"
 * edges. Hidden on small screens (md:block).
 *
 * Respects prefers-reduced-motion by showing final state statically.
 */

import { useRef, useState, useEffect, useId } from "react";

interface BlueprintStampProps {
  text: string;
  rotation?: number;
}

export default function BlueprintStamps({
  text,
  rotation = 0,
}: BlueprintStampProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const filterId = useId().replace(/:/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    // Check if already in viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

  const stampStyle: React.CSSProperties = {
    opacity: isVisible ? 0.18 : 0,
    transform: `rotate(${rotation}deg) scale(${isVisible ? 1 : 0.92})`,
    transition: `opacity 0.5s ${easing}, transform 0.5s ${easing}`,
    pointerEvents: "none",
    display: "inline-block",
  };

  return (
    <div
      ref={ref}
      className="hidden md:block"
      style={stampStyle}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: 160, height: 44 }}
      >
        <defs>
          {/* Subtle turbulence filter for rough ink stamp edges */}
          <filter id={`stamp-rough-${filterId}`} x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="4"
              seed="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g filter={`url(#stamp-rough-${filterId})`}>
          {/* Outer border rectangle */}
          <rect
            x="0.5" y="0.5"
            width="159" height="43"
            stroke="#C8A97E"
            strokeWidth="1"
            rx="0"
          />
          {/* Inner border rectangle — 3px inset */}
          <rect
            x="3.5" y="3.5"
            width="153" height="37"
            stroke="#C8A97E"
            strokeWidth="0.5"
            rx="0"
          />
        </g>

        {/* Stamp text — centered */}
        <text
          x="80"
          y="26"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#C8A97E"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="10"
          fontWeight="400"
          letterSpacing="0.2em"
          style={{ textTransform: "uppercase" as const }}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
