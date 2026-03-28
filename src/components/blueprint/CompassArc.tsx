"use client";

/**
 * CompassArc
 *
 * A drafting compass arc that sweeps across during a blueprint transition.
 * Overlaid on top of an existing BlueprintTransition via absolute positioning.
 * Uses GSAP ScrollTrigger to animate the arc stroke draw-on, pencil arm
 * rotation, and staggered tick mark fade-in.
 *
 * - Brass color (#C8A97E)
 * - prefers-reduced-motion: shows final state statically
 * - Mobile (below md): hides compass arms, shows just the arc
 */

import { useRef, useEffect, useId } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Arc geometry constants
const PIVOT_X = 600;
const PIVOT_Y = 270;
const RADIUS = 220;
const START_ANGLE_DEG = -70; // degrees from vertical (12 o'clock)
const END_ANGLE_DEG = 70;
const TICK_COUNT = 5;

// Convert angle (0 = straight up from pivot) to SVG coordinates
function angleToPoint(angleDeg: number): { x: number; y: number } {
  // 0deg = straight up, positive = clockwise
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: PIVOT_X + RADIUS * Math.cos(rad),
    y: PIVOT_Y + RADIUS * Math.sin(rad),
  };
}

// Build the SVG arc path from startAngle to endAngle
function buildArcPath(): string {
  const start = angleToPoint(START_ANGLE_DEG);
  const end = angleToPoint(END_ANGLE_DEG);
  // Large arc flag: 0 because we sweep less than 180deg
  // Sweep flag: 1 for clockwise
  return `M ${start.x},${start.y} A ${RADIUS},${RADIUS} 0 0 1 ${end.x},${end.y}`;
}

// Tick mark positions evenly distributed along the arc
function getTickPositions(): { x: number; y: number; angle: number }[] {
  const ticks: { x: number; y: number; angle: number }[] = [];
  const step = (END_ANGLE_DEG - START_ANGLE_DEG) / (TICK_COUNT + 1);
  for (let i = 1; i <= TICK_COUNT; i++) {
    const angle = START_ANGLE_DEG + step * i;
    const pt = angleToPoint(angle);
    ticks.push({ ...pt, angle });
  }
  return ticks;
}

// Degree labels at tick indices 1, 2, 3 (the middle three ticks)
const DEGREE_LABELS: { tickIndex: number; label: string }[] = [
  { tickIndex: 1, label: "30\u00B0" },
  { tickIndex: 2, label: "60\u00B0" },
  { tickIndex: 3, label: "90\u00B0" },
];

export default function CompassArc() {
  const containerRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const pencilArmRef = useRef<SVGGElement>(null);
  const tickRefs = useRef<(SVGLineElement | null)[]>([]);
  const uniqueId = useId().replace(/:/g, "");

  const ticks = getTickPositions();
  const arcPath = buildArcPath();

  // Needle arm endpoint: straight up from pivot
  const needleEnd = angleToPoint(0);
  // Pencil arm initial endpoint: start of arc
  const pencilStart = angleToPoint(START_ANGLE_DEG);

  useEffect(() => {
    const container = containerRef.current;
    const arcEl = arcRef.current;
    const pencilArm = pencilArmRef.current;
    if (!container || !arcEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Show final state statically
      gsap.set(arcEl, { strokeDashoffset: 0 });
      if (pencilArm) {
        gsap.set(pencilArm, { rotation: END_ANGLE_DEG, transformOrigin: `${PIVOT_X}px ${PIVOT_Y}px` });
      }
      tickRefs.current.forEach((tick) => {
        if (tick) gsap.set(tick, { opacity: 0.1 });
      });
      return;
    }

    // Set up arc stroke dash animation
    const arcLength = arcEl.getTotalLength ? arcEl.getTotalLength() : 500;
    gsap.set(arcEl, {
      strokeDasharray: arcLength,
      strokeDashoffset: arcLength,
    });

    // Hide ticks initially
    tickRefs.current.forEach((tick) => {
      if (tick) gsap.set(tick, { opacity: 0 });
    });

    // Set pencil arm initial rotation
    if (pencilArm) {
      gsap.set(pencilArm, {
        rotation: START_ANGLE_DEG,
        transformOrigin: `${PIVOT_X}px ${PIVOT_Y}px`,
      });
    }

    // Build timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 0.8,
      },
    });

    // Draw arc
    tl.to(arcEl, {
      strokeDashoffset: 0,
      duration: 1,
      ease: "none",
    }, 0);

    // Rotate pencil arm
    if (pencilArm) {
      tl.to(pencilArm, {
        rotation: END_ANGLE_DEG,
        duration: 1,
        ease: "none",
      }, 0);
    }

    // Stagger tick marks fading in
    const validTicks = tickRefs.current.filter(Boolean);
    if (validTicks.length > 0) {
      tl.to(validTicks, {
        opacity: 0.1,
        duration: 0.15,
        stagger: 0.15,
        ease: "none",
      }, 0.1);
    }

    return () => {
      tl.kill();
    };
  }, [uniqueId]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 300"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Compass pivot crosshair */}
        <g opacity="0.3">
          <line
            x1={PIVOT_X - 8} y1={PIVOT_Y} x2={PIVOT_X - 2} y2={PIVOT_Y}
            stroke="#C8A97E" strokeWidth="0.5"
          />
          <line
            x1={PIVOT_X + 2} y1={PIVOT_Y} x2={PIVOT_X + 8} y2={PIVOT_Y}
            stroke="#C8A97E" strokeWidth="0.5"
          />
          <line
            x1={PIVOT_X} y1={PIVOT_Y - 8} x2={PIVOT_X} y2={PIVOT_Y - 2}
            stroke="#C8A97E" strokeWidth="0.5"
          />
          <line
            x1={PIVOT_X} y1={PIVOT_Y + 2} x2={PIVOT_X} y2={PIVOT_Y + 8}
            stroke="#C8A97E" strokeWidth="0.5"
          />
          <circle
            cx={PIVOT_X} cy={PIVOT_Y} r="2"
            stroke="#C8A97E" strokeWidth="0.5" fill="none"
          />
        </g>

        {/* Arc sweep path */}
        <path
          ref={arcRef}
          d={arcPath}
          stroke="#C8A97E"
          strokeWidth="0.6"
          opacity="0.2"
          fill="none"
        />

        {/* Compass arms — hidden below md */}
        <g
          ref={pencilArmRef}
          className="hidden md:block"
          opacity="0.15"
        >
          {/* Needle arm (fixed, straight up) */}
          <line
            x1={PIVOT_X} y1={PIVOT_Y}
            x2={needleEnd.x} y2={needleEnd.y}
            stroke="#C8A97E" strokeWidth="0.4"
          />
          {/* Pencil arm (rotates with the group) — drawn at 0deg,
              the group rotation moves it to current angle */}
          <line
            x1={PIVOT_X} y1={PIVOT_Y}
            x2={pencilStart.x} y2={pencilStart.y}
            stroke="#C8A97E" strokeWidth="0.4"
          />
        </g>

        {/* Tick marks along the arc */}
        {ticks.map((tick, i) => {
          // Radial tick: short line segment pointing toward/away from pivot
          const rad = ((tick.angle - 90) * Math.PI) / 180;
          const innerR = RADIUS - 5;
          const outerR = RADIUS + 5;
          const x1 = PIVOT_X + innerR * Math.cos(rad);
          const y1 = PIVOT_Y + innerR * Math.sin(rad);
          const x2 = PIVOT_X + outerR * Math.cos(rad);
          const y2 = PIVOT_Y + outerR * Math.sin(rad);

          return (
            <line
              key={`tick-${i}`}
              ref={(el) => { tickRefs.current[i] = el; }}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#C8A97E" strokeWidth="0.3" opacity="0.1"
            />
          );
        })}

        {/* Degree labels */}
        {DEGREE_LABELS.map(({ tickIndex, label }) => {
          const tick = ticks[tickIndex];
          if (!tick) return null;
          const rad = ((tick.angle - 90) * Math.PI) / 180;
          const labelR = RADIUS + 14;
          const lx = PIVOT_X + labelR * Math.cos(rad);
          const ly = PIVOT_Y + labelR * Math.sin(rad);

          return (
            <text
              key={`label-${tickIndex}`}
              x={lx}
              y={ly}
              fill="#C8A97E"
              fontSize="7"
              opacity="0.12"
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="'JetBrains Mono', monospace"
            >
              {label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
