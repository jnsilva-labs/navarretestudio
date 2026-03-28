"use client";

/**
 * GridPulseWrapper
 *
 * Wraps a section with an animated blueprint grid background that subtly
 * pulses in opacity as the user scrolls. Creates ~3 gentle sine-wave
 * pulses through the section, with the grid opacity oscillating between
 * 0.06 and 0.14.
 *
 * - Brass grid lines (#C8A97E) at 60px spacing
 * - GSAP ScrollTrigger drives the opacity via onUpdate
 * - prefers-reduced-motion: fixed at 0.08 opacity, no animation
 */

import { useRef, useEffect, type ReactNode, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface GridPulseWrapperProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

const BASE_OPACITY = 0.08;

function getGridBackground(opacity: number): string {
  const color = `rgba(200, 169, 126, ${opacity})`;
  return [
    `linear-gradient(${color} 1px, transparent 1px)`,
    `linear-gradient(90deg, ${color} 1px, transparent 1px)`,
  ].join(", ");
}

export default function GridPulseWrapper({
  children,
  className = "",
  style,
  id,
}: GridPulseWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const gridEl = gridRef.current;
    if (!section || !gridEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gridEl.style.backgroundImage = getGridBackground(BASE_OPACITY);
      return;
    }

    // Set initial grid
    gridEl.style.backgroundImage = getGridBackground(BASE_OPACITY);

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const opacity =
          0.06 + 0.08 * Math.sin(self.progress * Math.PI * 3);
        gridEl.style.backgroundImage = getGridBackground(opacity);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      style={style}
      id={id}
    >
      {/* Grid overlay */}
      <div
        ref={gridRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundSize: "60px 60px",
          backgroundImage: getGridBackground(BASE_OPACITY),
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      {/* Content */}
      <div className="relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </section>
  );
}
