"use client";

/**
 * HeroBlueprintOverlay — Abstract Grid
 *
 * Animated SVG structural grid that draws itself over the drone video hero,
 * then dissolves once the video starts playing. Depicts the *language* of
 * architecture — datum lines, grid bubbles, dimension strings, north arrow,
 * title block — without depicting a specific building.
 *
 * Animation sequence:
 * 1. Grid lines draw outward from center (0–1.2s)
 * 2. Grid bubbles snap in (0.8–1.4s)
 * 3. Crosshair + centerlines draw (1.0–1.6s)
 * 4. Dimension strings draw (1.4–2.0s)
 * 5. Labels + title block fade in (1.8–2.6s)
 * 6. North arrow draws (2.0–2.5s)
 * 7. Brief hold at full visibility (~1.5s)
 * 8. Dissolve out: scale up slightly + fade to 0 (2s)
 *
 * Parent applies mix-blend-mode: screen.
 * Receives `videoLoaded` prop to trigger dissolve phase.
 */

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";

const BRASS = "#C8A97E";

const V_GRID_COLS = [
  { x: 150, label: "A" },
  { x: 280, label: "B" },
  { x: 410, label: "C" },
  { x: 540, label: "D" },
  { x: 670, label: "E" },
  { x: 800, label: "F" },
  { x: 930, label: "G" },
  { x: 1060, label: "H" },
];

const H_GRID_ROWS = [
  { y: 140, label: "1" },
  { y: 280, label: "2" },
  { y: 420, label: "3" },
  { y: 560, label: "4" },
  { y: 700, label: "5" },
];

const DIMENSIONS = [
  { x1: 150, x2: 410, y: 90, label: "26'-0\"" },
  { x1: 410, x2: 670, y: 90, label: "26'-0\"" },
  { x1: 670, x2: 1060, y: 90, label: "39'-0\"" },
];

const CROSS_CENTER = { x: 540, y: 420 };

interface Props {
  videoLoaded?: boolean;
}

export default function HeroBlueprintOverlay({ videoLoaded = false }: Props) {
  const [shouldRender, setShouldRender] = useState(false);
  const [drawComplete, setDrawComplete] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const dissolveTlRef = useRef<gsap.core.Timeline | null>(null);

  // Delay mount by 600ms to let video poster settle
  useEffect(() => {
    const timer = setTimeout(() => setShouldRender(true), 600);
    return () => clearTimeout(timer);
  }, []);

  // Dissolve out when video loads AND draw is complete
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !videoLoaded || !drawComplete) return;

    // Hold for a moment so the user sees the completed grid
    const dissolveTimer = setTimeout(() => {
      const dissolveTl = gsap.timeline();
      dissolveTlRef.current = dissolveTl;

      dissolveTl.to(svg, {
        opacity: 0,
        scale: 1.04,
        duration: 2.5,
        ease: "power2.inOut",
        transformOrigin: "center center",
      });
    }, 1500);

    return () => {
      clearTimeout(dissolveTimer);
      dissolveTlRef.current?.kill();
    };
  }, [videoLoaded, drawComplete]);

  const setupAnimations = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Set up strokeDasharray/strokeDashoffset on all drawable lines
    const drawables = svg.querySelectorAll<SVGGeometryElement>(".bp-draw");
    drawables.forEach((el) => {
      const length = el.getTotalLength ? el.getTotalLength() : 2000;
      gsap.set(el, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: el.dataset.finalOpacity || "0.15",
      });
    });

    const snapEls = svg.querySelectorAll<SVGElement>(".bp-snap");
    gsap.set(snapEls, { opacity: 0, scale: 0.5, transformOrigin: "center center" });

    const fadeEls = svg.querySelectorAll<SVGElement>(".bp-fade");
    gsap.set(fadeEls, { opacity: 0 });

    const tl = gsap.timeline();
    tlRef.current = tl;

    // t=0.0s: Vertical grid lines draw downward (1.2s, stagger 0.06)
    const vGridLines = svg.querySelectorAll(".bp-vgrid");
    if (vGridLines.length > 0) {
      tl.to(vGridLines, {
        strokeDashoffset: 0,
        duration: 1.2,
        stagger: 0.06,
        ease: "none",
      }, 0);
    }

    // t=0.2s: Horizontal grid lines draw across (1.0s, stagger 0.08)
    const hGridLines = svg.querySelectorAll(".bp-hgrid");
    if (hGridLines.length > 0) {
      tl.to(hGridLines, {
        strokeDashoffset: 0,
        duration: 1.0,
        stagger: 0.08,
        ease: "none",
      }, 0.2);
    }

    // t=0.8s: Grid bubbles snap in
    if (snapEls.length > 0) {
      tl.to(snapEls, {
        opacity: (_: number, t: Element) => (t as SVGElement).dataset.finalOpacity || "0.2",
        scale: 1,
        duration: 0.35,
        stagger: 0.03,
        ease: "back.out(2)",
      }, 0.8);
    }

    // t=1.0s: Crosshair / centerlines draw
    const centerlines = svg.querySelectorAll(".bp-center");
    if (centerlines.length > 0) {
      tl.to(centerlines, {
        strokeDashoffset: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "none",
      }, 1.0);
    }

    // t=1.4s: Dimension lines draw
    const dimLines = svg.querySelectorAll(".bp-dimline");
    if (dimLines.length > 0) {
      tl.to(dimLines, {
        strokeDashoffset: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: "none",
      }, 1.4);
    }

    // t=1.8s: Labels fade in
    const labels = svg.querySelectorAll(".bp-label");
    if (labels.length > 0) {
      tl.to(labels, {
        opacity: (_: number, t: Element) => (t as SVGElement).dataset.finalOpacity || "0.2",
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
      }, 1.8);
    }

    // t=2.0s: North arrow draws
    const northArrow = svg.querySelectorAll(".bp-north");
    if (northArrow.length > 0) {
      tl.to(northArrow, {
        strokeDashoffset: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "none",
      }, 2.0);
    }

    // t=2.2s: Title block + scale text fade in
    const titleBlock = svg.querySelectorAll(".bp-title");
    if (titleBlock.length > 0) {
      tl.to(titleBlock, {
        opacity: (_: number, t: Element) => (t as SVGElement).dataset.finalOpacity || "0.15",
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
      }, 2.2);
    }

    // Mark draw complete
    tl.call(() => setDrawComplete(true));
  }, []);

  useEffect(() => {
    if (!shouldRender) return;

    const raf = requestAnimationFrame(() => {
      setupAnimations();
    });

    return () => {
      cancelAnimationFrame(raf);
      tlRef.current?.kill();
      dissolveTlRef.current?.kill();
      if (svgRef.current) gsap.killTweensOf(svgRef.current);
    };
  }, [shouldRender, setupAnimations]);

  if (!shouldRender) return null;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
      fill="none"
      aria-hidden="true"
    >
      {/* 1. Vertical grid lines */}
      {V_GRID_COLS.map((col, i) => (
        <line
          key={`vg-${i}`}
          className="bp-draw bp-vgrid"
          data-final-opacity="0.1"
          x1={col.x} y1="60" x2={col.x} y2="750"
          stroke={BRASS} strokeWidth="0.3"
          strokeDasharray="4 6"
        />
      ))}

      {/* 2. Horizontal grid lines */}
      {H_GRID_ROWS.map((row, i) => (
        <line
          key={`hg-${i}`}
          className="bp-draw bp-hgrid"
          data-final-opacity="0.08"
          x1="70" y1={row.y} x2="1130" y2={row.y}
          stroke={BRASS} strokeWidth="0.3"
          strokeDasharray="4 6"
        />
      ))}

      {/* 3. Grid bubbles — circles with letter/number labels */}
      {/* Column bubbles along top */}
      {V_GRID_COLS.map((col, i) => (
        <g key={`cb-${i}`} className="bp-snap" data-final-opacity="0.25">
          <circle
            cx={col.x} cy="45" r="12"
            stroke={BRASS} strokeWidth="0.5" fill="none"
          />
          <text
            x={col.x} y="49"
            textAnchor="middle"
            fill={BRASS}
            fontSize="9"
            fontFamily="'Inter', sans-serif"
            fontWeight="500"
          >
            {col.label}
          </text>
        </g>
      ))}

      {/* Row bubbles along left */}
      {H_GRID_ROWS.map((row, i) => (
        <g key={`rb-${i}`} className="bp-snap" data-final-opacity="0.25">
          <circle
            cx="45" cy={row.y} r="12"
            stroke={BRASS} strokeWidth="0.5" fill="none"
          />
          <text
            x="45" y={row.y + 4}
            textAnchor="middle"
            fill={BRASS}
            fontSize="9"
            fontFamily="'Inter', sans-serif"
            fontWeight="500"
          >
            {row.label}
          </text>
        </g>
      ))}

      {/* 4. Centerline crosshair at D-3 */}
      <line
        className="bp-draw bp-center"
        data-final-opacity="0.12"
        x1={CROSS_CENTER.x - 60} y1={CROSS_CENTER.y}
        x2={CROSS_CENTER.x + 60} y2={CROSS_CENTER.y}
        stroke={BRASS} strokeWidth="0.4"
        strokeDasharray="8 3 2 3"
      />
      <line
        className="bp-draw bp-center"
        data-final-opacity="0.12"
        x1={CROSS_CENTER.x} y1={CROSS_CENTER.y - 60}
        x2={CROSS_CENTER.x} y2={CROSS_CENTER.y + 60}
        stroke={BRASS} strokeWidth="0.4"
        strokeDasharray="8 3 2 3"
      />
      {/* Small crosshair target circle */}
      <circle
        className="bp-snap"
        data-final-opacity="0.15"
        cx={CROSS_CENTER.x} cy={CROSS_CENTER.y} r="8"
        stroke={BRASS} strokeWidth="0.4" fill="none"
      />
      <circle
        className="bp-snap"
        data-final-opacity="0.1"
        cx={CROSS_CENTER.x} cy={CROSS_CENTER.y} r="2"
        stroke={BRASS} strokeWidth="0.3" fill={BRASS}
      />

      {/* Secondary crosshair at F-2 */}
      <line
        className="bp-draw bp-center"
        data-final-opacity="0.08"
        x1={800 - 40} y1={280}
        x2={800 + 40} y2={280}
        stroke={BRASS} strokeWidth="0.3"
        strokeDasharray="8 3 2 3"
      />
      <line
        className="bp-draw bp-center"
        data-final-opacity="0.08"
        x1={800} y1={280 - 40}
        x2={800} y2={280 + 40}
        stroke={BRASS} strokeWidth="0.3"
        strokeDasharray="8 3 2 3"
      />

      {/* 5. Dimension strings along top */}
      {DIMENSIONS.map((d, i) => (
        <g key={`dim-${i}`}>
          <line
            className="bp-draw bp-dimline"
            data-final-opacity="0.1"
            x1={d.x1} y1={d.y} x2={d.x2} y2={d.y}
            stroke={BRASS} strokeWidth="0.3"
          />
          {/* Tick marks */}
          <line
            className="bp-draw bp-dimline"
            data-final-opacity="0.1"
            x1={d.x1} y1={d.y - 5} x2={d.x1} y2={d.y + 5}
            stroke={BRASS} strokeWidth="0.3"
          />
          <line
            className="bp-draw bp-dimline"
            data-final-opacity="0.1"
            x1={d.x2} y1={d.y - 5} x2={d.x2} y2={d.y + 5}
            stroke={BRASS} strokeWidth="0.3"
          />
          <text
            className="bp-fade bp-label"
            data-final-opacity="0.18"
            x={(d.x1 + d.x2) / 2}
            y={d.y - 8}
            textAnchor="middle"
            fill={BRASS}
            fontSize="7"
            fontFamily="monospace"
          >
            {d.label}
          </text>
        </g>
      ))}

      {/* 6. North arrow — top right area */}
      <g>
        <line
          className="bp-draw bp-north"
          data-final-opacity="0.2"
          x1="1120" y1="180" x2="1120" y2="120"
          stroke={BRASS} strokeWidth="0.5"
        />
        {/* Arrowhead */}
        <path
          className="bp-draw bp-north"
          data-final-opacity="0.2"
          d="M 1114,132 L 1120,118 L 1126,132"
          stroke={BRASS} strokeWidth="0.5"
          strokeLinejoin="round"
        />
        <text
          className="bp-fade bp-label"
          data-final-opacity="0.2"
          x="1120"
          y="196"
          textAnchor="middle"
          fill={BRASS}
          fontSize="9"
          fontFamily="'Inter', sans-serif"
          fontWeight="600"
          letterSpacing="0.05em"
        >
          N
        </text>
      </g>

      {/* 7. Title block — bottom right corner */}
      <g>
        {/* Title block border lines */}
        <line
          className="bp-draw bp-dimline"
          data-final-opacity="0.12"
          x1="920" y1="730" x2="1140" y2="730"
          stroke={BRASS} strokeWidth="0.4"
        />
        <line
          className="bp-draw bp-dimline"
          data-final-opacity="0.12"
          x1="920" y1="730" x2="920" y2="780"
          stroke={BRASS} strokeWidth="0.4"
        />
        <line
          className="bp-draw bp-dimline"
          data-final-opacity="0.08"
          x1="920" y1="755" x2="1140" y2="755"
          stroke={BRASS} strokeWidth="0.3"
        />

        {/* Title block text */}
        <text
          className="bp-fade bp-title"
          data-final-opacity="0.15"
          x="935"
          y="747"
          fill={BRASS}
          fontSize="8"
          fontFamily="monospace"
          letterSpacing="0.1em"
        >
          NAVARRETE STUDIO
        </text>
        <text
          className="bp-fade bp-title"
          data-final-opacity="0.12"
          x="935"
          y="770"
          fill={BRASS}
          fontSize="6.5"
          fontFamily="monospace"
        >
          STRUCTURAL GRID
        </text>
        <text
          className="bp-fade bp-title"
          data-final-opacity="0.12"
          x="1100"
          y="747"
          textAnchor="end"
          fill={BRASS}
          fontSize="7"
          fontFamily="monospace"
        >
          A-101
        </text>
        <text
          className="bp-fade bp-title"
          data-final-opacity="0.10"
          x="1100"
          y="770"
          textAnchor="end"
          fill={BRASS}
          fontSize="6.5"
          fontFamily="monospace"
        >
          {"SCALE: 1/4\" = 1'-0\""}
        </text>
      </g>
    </svg>
  );
}
