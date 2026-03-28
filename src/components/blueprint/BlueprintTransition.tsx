"use client";

/**
 * BlueprintTransition
 *
 * Animated SVG transition between project spreads. Uses GSAP ScrollTrigger
 * to draw architectural line patterns as the user scrolls through the gap.
 * Four variants: horizontal, grid, perspective, elevation.
 *
 * Each variant features:
 * - SVG paths animating stroke-dasharray/stroke-dashoffset
 * - Sheet label (A-102, A-103, etc.) fading in at center
 * - Faint architectural wireframe at 8-10% opacity
 * - Brass color (#C8A97E) at 30-40% opacity
 * - ~30vh total height
 * - Triggered by ScrollTrigger
 * - prefers-reduced-motion: shows static result
 */

import { useRef, useEffect, useId } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type TransitionVariant = "horizontal" | "grid" | "perspective" | "elevation";

interface BlueprintTransitionProps {
  /** Sheet label displayed at center, e.g. "A-102" */
  label: string;
  /** Visual variant of the SVG line animation */
  variant: TransitionVariant;
  /** Additional CSS classes */
  className?: string;
}

/* ─── Variant: Horizontal ──────────────────────────────────────────── */

function HorizontalSVG({ id }: { id: string }) {
  return (
    <svg
      className="blueprint-svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main center line */}
      <line
        className={`bp-line bp-line-main-${id}`}
        x1="600" y1="60" x2="0" y2="60"
        stroke="#C8A97E" strokeWidth="0.5" opacity="0.35"
      />
      <line
        className={`bp-line bp-line-main2-${id}`}
        x1="600" y1="60" x2="1200" y2="60"
        stroke="#C8A97E" strokeWidth="0.5" opacity="0.35"
      />
      {/* Secondary parallel lines */}
      <line
        className={`bp-line bp-line-sec1-${id}`}
        x1="600" y1="40" x2="100" y2="40"
        stroke="#C8A97E" strokeWidth="0.3" opacity="0.2"
      />
      <line
        className={`bp-line bp-line-sec2-${id}`}
        x1="600" y1="40" x2="1100" y2="40"
        stroke="#C8A97E" strokeWidth="0.3" opacity="0.2"
      />
      <line
        className={`bp-line bp-line-sec3-${id}`}
        x1="600" y1="80" x2="200" y2="80"
        stroke="#C8A97E" strokeWidth="0.3" opacity="0.2"
      />
      <line
        className={`bp-line bp-line-sec4-${id}`}
        x1="600" y1="80" x2="1000" y2="80"
        stroke="#C8A97E" strokeWidth="0.3" opacity="0.2"
      />
      {/* Tick marks */}
      <line x1="300" y1="55" x2="300" y2="65" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" className={`bp-line bp-tick-${id}`} />
      <line x1="900" y1="55" x2="900" y2="65" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" className={`bp-line bp-tick-${id}`} />
      <line x1="450" y1="55" x2="450" y2="65" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" className={`bp-line bp-tick-${id}`} />
      <line x1="750" y1="55" x2="750" y2="65" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" className={`bp-line bp-tick-${id}`} />
    </svg>
  );
}

/* ─── Variant: Grid ────────────────────────────────────────────────── */

function GridSVG({ id }: { id: string }) {
  const crosshairs: [number, number][] = [
    [200, 30], [400, 30], [600, 30], [800, 30], [1000, 30],
    [200, 60], [400, 60], [600, 60], [800, 60], [1000, 60],
    [200, 90], [400, 90], [600, 90], [800, 90], [1000, 90],
  ];

  return (
    <svg
      className="blueprint-svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Grid lines connecting crosshairs */}
      {[30, 60, 90].map((y) => (
        <line
          key={`h-${y}`}
          className={`bp-line bp-grid-h-${id}`}
          x1="200" y1={y} x2="1000" y2={y}
          stroke="#C8A97E" strokeWidth="0.3" opacity="0.15"
        />
      ))}
      {[200, 400, 600, 800, 1000].map((x) => (
        <line
          key={`v-${x}`}
          className={`bp-line bp-grid-v-${id}`}
          x1={x} y1="30" x2={x} y2="90"
          stroke="#C8A97E" strokeWidth="0.3" opacity="0.15"
        />
      ))}
      {/* Crosshair marks at intersections */}
      {crosshairs.map(([cx, cy], i) => (
        <g key={i} className={`bp-crosshair-${id}`} opacity="0">
          <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="#C8A97E" strokeWidth="0.5" opacity="0.4" />
          <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="#C8A97E" strokeWidth="0.5" opacity="0.4" />
          <circle cx={cx} cy={cy} r="3" stroke="#C8A97E" strokeWidth="0.3" fill="none" opacity="0.25" />
        </g>
      ))}
    </svg>
  );
}

/* ─── Variant: Perspective ─────────────────────────────────────────── */

function PerspectiveSVG({ id }: { id: string }) {
  // Lines converging to vanishing point at center
  const vx = 600;
  const vy = 60;
  const endpoints: [number, number][] = [
    [0, 0], [200, 0], [400, 0], [800, 0], [1000, 0], [1200, 0],
    [0, 120], [200, 120], [400, 120], [800, 120], [1000, 120], [1200, 120],
  ];

  return (
    <svg
      className="blueprint-svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {endpoints.map(([ex, ey], i) => (
        <line
          key={i}
          className={`bp-line bp-persp-${id}`}
          x1={vx} y1={vy} x2={ex} y2={ey}
          stroke="#C8A97E" strokeWidth="0.4" opacity="0.25"
        />
      ))}
      {/* Vanishing point marker */}
      <circle
        className={`bp-vp-${id}`}
        cx={vx} cy={vy} r="4"
        stroke="#C8A97E" strokeWidth="0.5" fill="none" opacity="0"
      />
      <circle
        className={`bp-vp-${id}`}
        cx={vx} cy={vy} r="1.5"
        fill="#C8A97E" opacity="0"
      />
    </svg>
  );
}

/* ─── Variant: Elevation ───────────────────────────────────────────── */

function ElevationSVG({ id }: { id: string }) {
  // Simple architectural elevation silhouette
  const elevationPath = `
    M 100,90
    L 100,50
    L 200,50
    L 200,30
    L 280,30
    L 280,20
    L 320,10
    L 360,20
    L 360,30
    L 500,30
    L 500,45
    L 600,45
    L 600,25
    L 700,25
    L 700,45
    L 800,45
    L 800,35
    L 850,35
    L 850,25
    L 900,20
    L 950,25
    L 950,35
    L 1000,35
    L 1000,50
    L 1100,50
    L 1100,90
  `;

  // Ground line
  const groundLine = "M 50,90 L 1150,90";

  return (
    <svg
      className="blueprint-svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ground line */}
      <path
        className={`bp-line bp-ground-${id}`}
        d={groundLine}
        stroke="#C8A97E" strokeWidth="0.5" opacity="0.3"
      />
      {/* Building elevation silhouette */}
      <path
        className={`bp-line bp-elev-${id}`}
        d={elevationPath}
        stroke="#C8A97E" strokeWidth="0.6" opacity="0.35"
        strokeLinejoin="miter"
      />
      {/* Dimension lines */}
      <line className={`bp-line bp-dim-${id}`} x1="100" y1="100" x2="1100" y2="100" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" />
      <line className={`bp-line bp-dim-${id}`} x1="100" y1="97" x2="100" y2="103" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" />
      <line className={`bp-line bp-dim-${id}`} x1="1100" y1="97" x2="1100" y2="103" stroke="#C8A97E" strokeWidth="0.3" opacity="0.15" />
    </svg>
  );
}

/* ─── Main Component ───────────────────────────────────────────────── */

export default function BlueprintTransition({
  label,
  variant,
  className = "",
}: BlueprintTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const uniqueId = useId().replace(/:/g, "");

  useEffect(() => {
    const container = containerRef.current;
    const labelEl = labelRef.current;
    if (!container || !labelEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Show everything static
      gsap.set(container.querySelectorAll(".bp-line"), { opacity: (_, t) => {
        const el = t as SVGElement;
        return parseFloat(el.getAttribute("opacity") || "0.3");
      }});
      gsap.set(labelEl, { opacity: 1 });
      return;
    }

    // Get all SVG line/path elements
    const lines = container.querySelectorAll<SVGGeometryElement>(".bp-line");

    // Calculate and set stroke-dasharray for each line
    lines.forEach((line) => {
      const length = line.getTotalLength ? line.getTotalLength() : 1000;
      gsap.set(line, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
    });

    // Hide label initially
    gsap.set(labelEl, { opacity: 0, y: 10 });

    // Build timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        end: "bottom 30%",
        scrub: 0.8,
      },
    });

    // Draw lines
    tl.to(lines, {
      strokeDashoffset: 0,
      duration: 1,
      stagger: 0.05,
      ease: "none",
    }, 0);

    // Variant-specific animations
    if (variant === "grid") {
      const crosshairs = container.querySelectorAll(`[class*="bp-crosshair"]`);
      gsap.set(crosshairs, { opacity: 0, scale: 0 });
      tl.to(crosshairs, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        stagger: 0.03,
        ease: "back.out(2)",
      }, 0.3);
    }

    if (variant === "perspective") {
      const vpMarkers = container.querySelectorAll(`[class*="bp-vp"]`);
      tl.to(vpMarkers, {
        opacity: 0.4,
        duration: 0.4,
        ease: "power2.out",
      }, 0.5);
    }

    // Fade in label
    tl.to(labelEl, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power3.out",
    }, 0.4);

    return () => {
      tl.kill();
    };
  }, [variant, uniqueId]);

  const SVGComponent = {
    horizontal: HorizontalSVG,
    grid: GridSVG,
    perspective: PerspectiveSVG,
    elevation: ElevationSVG,
  }[variant];

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        height: "15vh",
        minHeight: "100px",
        maxHeight: "180px",
      }}
      role="separator"
      aria-label={`Section transition ${label}`}
    >
      {/* SVG lines container */}
      <div className="absolute inset-0 flex items-center justify-center px-[4vw]">
        <SVGComponent id={uniqueId} />
      </div>

      {/* Center label */}
      <div
        ref={labelRef}
        className="relative z-10 flex flex-col items-center gap-1"
      >
        <div
          className="border px-5 py-2.5"
          style={{
            borderColor: "rgba(200, 169, 126, 0.2)",
            background: "var(--bg-light)",
          }}
        >
          <span
            className="text-annotation tracking-[0.2em] leading-none"
            style={{ color: "var(--accent)" }}
          >
            {label}
          </span>
        </div>
      </div>

      <style jsx>{`
        .blueprint-svg {
          width: 100%;
          height: 60%;
          max-height: 120px;
        }
      `}</style>
    </div>
  );
}
