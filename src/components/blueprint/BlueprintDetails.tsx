"use client";

/**
 * BlueprintDetails
 *
 * Contextual SVG architectural detail fragments that draw in the margin
 * as the user scrolls past project sections. Desktop only (hidden below lg).
 *
 * Five variants: roof, stair, window, foundation, door — each a small
 * architectural section/plan drawing animated via GSAP ScrollTrigger
 * stroke-dashoffset scrub.
 *
 * Positioned sticky at viewport center, pinned to left or right margin.
 * Final opacity 0.2 — subtle background texture, never competing with content.
 *
 * Respects prefers-reduced-motion by showing final state statically.
 */

import { useRef, useEffect, useId } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type DetailVariant = "roof" | "stair" | "window" | "foundation" | "door";

interface BlueprintDetailProps {
  variant: DetailVariant;
  side?: "left" | "right";
}

/* ─── Variant: Roof Section ──────────────────────────────────────── */

function RoofSVG({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ridge beam */}
      <line
        className={`bp-detail-${id}`}
        x1="20" y1="18" x2="100" y2="18"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      {/* Rafters angling down from ridge to fascia */}
      <line
        className={`bp-detail-${id}`}
        x1="30" y1="18" x2="10" y2="82"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="48" y1="18" x2="28" y2="82"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="66" y1="18" x2="46" y2="82"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="84" y1="18" x2="64" y2="82"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="100" y1="18" x2="80" y2="82"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Fascia board */}
      <line
        className={`bp-detail-${id}`}
        x1="8" y1="82" x2="82" y2="82"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      {/* Soffit detail — short horizontal return at fascia */}
      <line
        className={`bp-detail-${id}`}
        x1="8" y1="82" x2="8" y2="88"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="8" y1="88" x2="18" y2="88"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Collar tie — horizontal brace between two rafters */}
      <line
        className={`bp-detail-${id}`}
        x1="38" y1="48" x2="72" y2="48"
        stroke="#C8A97E" strokeWidth="0.5"
      />
    </svg>
  );
}

/* ─── Variant: Stair Section ─────────────────────────────────────── */

function StairSVG({ id }: { id: string }) {
  // 5 stepped treads going up-right with a handrail
  const treads = [
    { x: 18, y: 96 },
    { x: 34, y: 80 },
    { x: 50, y: 64 },
    { x: 66, y: 48 },
    { x: 82, y: 32 },
  ];

  const stairPath = treads
    .map((t, i) => {
      if (i === 0) return `M ${t.x},${t.y}`;
      const prev = treads[i - 1];
      // Vertical riser then horizontal tread
      return `L ${prev.x},${t.y} L ${t.x},${t.y}`;
    })
    .join(" ");

  // Final riser to top
  const fullPath = `${stairPath} L 82,16`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Stair profile (risers + treads) */}
      <path
        className={`bp-detail-${id}`}
        d={fullPath}
        stroke="#C8A97E" strokeWidth="0.7"
        strokeLinejoin="miter"
      />
      {/* Handrail — diagonal line above treads */}
      <line
        className={`bp-detail-${id}`}
        x1="14" y1="86" x2="78" y2="6"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      {/* Handrail posts at bottom and top */}
      <line
        className={`bp-detail-${id}`}
        x1="14" y1="86" x2="14" y2="96"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="78" y1="6" x2="78" y2="16"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Intermediate balusters */}
      <line
        className={`bp-detail-${id}`}
        x1="30" y1="70" x2="30" y2="80"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="46" y1="54" x2="46" y2="64"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="62" y1="38" x2="62" y2="48"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Floor line at base */}
      <line
        className={`bp-detail-${id}`}
        x1="10" y1="96" x2="40" y2="96"
        stroke="#C8A97E" strokeWidth="0.5"
      />
    </svg>
  );
}

/* ─── Variant: Window Section ────────────────────────────────────── */

function WindowSVG({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Wall section — left */}
      <rect
        className={`bp-detail-${id}`}
        x="10" y="16" width="14" height="88"
        stroke="#C8A97E" strokeWidth="0.7"
      />
      {/* Wall section — right */}
      <rect
        className={`bp-detail-${id}`}
        x="96" y="16" width="14" height="88"
        stroke="#C8A97E" strokeWidth="0.7"
      />
      {/* Outer window frame */}
      <rect
        className={`bp-detail-${id}`}
        x="26" y="20" width="68" height="76"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      {/* Inner frame — upper sash */}
      <rect
        className={`bp-detail-${id}`}
        x="30" y="24" width="60" height="34"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Inner frame — lower sash */}
      <rect
        className={`bp-detail-${id}`}
        x="30" y="58" width="60" height="34"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Meeting rail — thicker line where sashes overlap */}
      <line
        className={`bp-detail-${id}`}
        x1="28" y1="57" x2="92" y2="57"
        stroke="#C8A97E" strokeWidth="1"
      />
      {/* Upper sash muntin (vertical divider) */}
      <line
        className={`bp-detail-${id}`}
        x1="60" y1="24" x2="60" y2="58"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Lower sash muntin */}
      <line
        className={`bp-detail-${id}`}
        x1="60" y1="58" x2="60" y2="92"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Sill — projecting ledge at bottom */}
      <line
        className={`bp-detail-${id}`}
        x1="22" y1="96" x2="98" y2="96"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      <line
        className={`bp-detail-${id}`}
        x1="20" y1="100" x2="100" y2="100"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Drip edge under sill */}
      <line
        className={`bp-detail-${id}`}
        x1="22" y1="102" x2="98" y2="102"
        stroke="#C8A97E" strokeWidth="0.3"
      />
    </svg>
  );
}

/* ─── Variant: Foundation / Footing Detail ───────────────────────── */

function FoundationSVG({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* T-shaped concrete footing */}
      {/* Stem wall (vertical part of T) */}
      <rect
        className={`bp-detail-${id}`}
        x="42" y="14" width="36" height="52"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      {/* Footing pad (horizontal base of T) */}
      <rect
        className={`bp-detail-${id}`}
        x="18" y="66" width="84" height="22"
        stroke="#C8A97E" strokeWidth="0.8"
      />
      {/* Earth fill hatch lines above footing — diagonal lines */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x1 = 10 + i * 12;
        const x2 = x1 + 16;
        return (
          <line
            key={`hatch-l-${i}`}
            className={`bp-detail-${id}`}
            x1={Math.max(x1, 10)} y1="96"
            x2={Math.min(x2, 110)} y2="88"
            stroke="#C8A97E" strokeWidth="0.3"
          />
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const x1 = 16 + i * 14;
        const x2 = x1 + 18;
        return (
          <line
            key={`hatch-r-${i}`}
            className={`bp-detail-${id}`}
            x1={Math.max(x1, 10)} y1="104"
            x2={Math.min(x2, 110)} y2="96"
            stroke="#C8A97E" strokeWidth="0.3"
          />
        );
      })}
      {/* Ground line */}
      <line
        className={`bp-detail-${id}`}
        x1="8" y1="14" x2="112" y2="14"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Grade marks at ground line */}
      <line
        className={`bp-detail-${id}`}
        x1="8" y1="14" x2="14" y2="20"
        stroke="#C8A97E" strokeWidth="0.3"
      />
      <line
        className={`bp-detail-${id}`}
        x1="14" y1="14" x2="20" y2="20"
        stroke="#C8A97E" strokeWidth="0.3"
      />
      <line
        className={`bp-detail-${id}`}
        x1="100" y1="14" x2="106" y2="20"
        stroke="#C8A97E" strokeWidth="0.3"
      />
      <line
        className={`bp-detail-${id}`}
        x1="106" y1="14" x2="112" y2="20"
        stroke="#C8A97E" strokeWidth="0.3"
      />
      {/* Rebar dots inside stem */}
      <circle
        className={`bp-detail-${id}`}
        cx="50" cy="58" r="2"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <circle
        className={`bp-detail-${id}`}
        cx="70" cy="58" r="2"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Rebar dots inside footing */}
      <circle
        className={`bp-detail-${id}`}
        cx="36" cy="78" r="2"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <circle
        className={`bp-detail-${id}`}
        cx="84" cy="78" r="2"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Earth fill below footing */}
      <line
        className={`bp-detail-${id}`}
        x1="8" y1="88" x2="112" y2="88"
        stroke="#C8A97E" strokeWidth="0.3"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

/* ─── Variant: Door Plan View ────────────────────────────────────── */

function DoorSVG({ id }: { id: string }) {
  // Classic plan symbol: wall gap, door leaf line, quarter-circle swing arc
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Wall — left segment */}
      <line
        className={`bp-detail-${id}`}
        x1="10" y1="70" x2="30" y2="70"
        stroke="#C8A97E" strokeWidth="1"
      />
      {/* Wall — right segment (with gap for door) */}
      <line
        className={`bp-detail-${id}`}
        x1="90" y1="70" x2="110" y2="70"
        stroke="#C8A97E" strokeWidth="1"
      />
      {/* Wall thickness — left */}
      <line
        className={`bp-detail-${id}`}
        x1="10" y1="74" x2="30" y2="74"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Wall thickness — right */}
      <line
        className={`bp-detail-${id}`}
        x1="90" y1="74" x2="110" y2="74"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Door leaf — straight line from hinge to leading edge */}
      <line
        className={`bp-detail-${id}`}
        x1="30" y1="70" x2="30" y2="12"
        stroke="#C8A97E" strokeWidth="0.7"
      />
      {/* Quarter-circle swing arc */}
      <path
        className={`bp-detail-${id}`}
        d="M 30,12 A 58,58 0 0,1 88,70"
        stroke="#C8A97E" strokeWidth="0.5"
        strokeDasharray="3 2"
      />
      {/* Hinge indicator — small cross at pivot */}
      <line
        className={`bp-detail-${id}`}
        x1="28" y1="68" x2="32" y2="72"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="32" y1="68" x2="28" y2="72"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      {/* Threshold line */}
      <line
        className={`bp-detail-${id}`}
        x1="30" y1="72" x2="90" y2="72"
        stroke="#C8A97E" strokeWidth="0.3"
        strokeDasharray="2 2"
      />
      {/* Door frame jambs */}
      <line
        className={`bp-detail-${id}`}
        x1="30" y1="66" x2="30" y2="78"
        stroke="#C8A97E" strokeWidth="0.5"
      />
      <line
        className={`bp-detail-${id}`}
        x1="90" y1="66" x2="90" y2="78"
        stroke="#C8A97E" strokeWidth="0.5"
      />
    </svg>
  );
}

/* ─── Main Component ─────────────────────────────────────────────── */

export default function BlueprintDetails({
  variant,
  side = "left",
}: BlueprintDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const uniqueId = useId().replace(/:/g, "");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const strokes = container.querySelectorAll<SVGGeometryElement>(
      `[class*="bp-detail-${uniqueId}"]`
    );

    if (prefersReducedMotion) {
      // Show final state immediately
      gsap.set(container, { opacity: 0.2 });
      return;
    }

    // Set initial state
    gsap.set(container, { opacity: 0 });

    // Calculate and set stroke-dasharray for each element
    strokes.forEach((el) => {
      if (el.getTotalLength) {
        const length = el.getTotalLength();
        gsap.set(el, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      }
    });

    // Build timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        end: "top 40%",
        scrub: 0.5,
      },
    });

    // Fade in container
    tl.to(container, {
      opacity: 0.2,
      duration: 0.3,
      ease: "none",
    }, 0);

    // Draw all strokes
    tl.to(strokes, {
      strokeDashoffset: 0,
      duration: 1,
      stagger: 0.04,
      ease: "none",
    }, 0);

    return () => {
      tl.kill();
    };
  }, [uniqueId]);

  const SVGComponent = {
    roof: RoofSVG,
    stair: StairSVG,
    window: WindowSVG,
    foundation: FoundationSVG,
    door: DoorSVG,
  }[variant];

  return (
    <div
      ref={containerRef}
      className="hidden lg:block pointer-events-none"
      style={{
        position: "sticky",
        top: "50vh",
        transform: "translateY(-50%)",
        width: 80,
        ...(side === "left" ? { left: "2vw" } : { right: "2vw", marginLeft: "auto" }),
      }}
      aria-hidden="true"
    >
      <SVGComponent id={uniqueId} />
    </div>
  );
}
