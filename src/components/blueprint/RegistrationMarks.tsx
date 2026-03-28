"use client";

/**
 * RegistrationMarks
 *
 * Wrapper component that adds print-registration crosshair marks (⌖) in
 * all four corners of any image container. Like the marks on architectural
 * plates and monograph prints — every image on the site feels like a
 * carefully catalogued plate in an architectural publication.
 *
 * Usage:
 *   <RegistrationMarks>
 *     <Image src="..." alt="..." fill />
 *   </RegistrationMarks>
 */

import { type ReactNode } from "react";

interface RegistrationMarksProps {
  children: ReactNode;
  /** Inset from container edge in pixels */
  inset?: number;
  /** Size of each crosshair mark in pixels */
  size?: number;
  /** Color of the marks */
  color?: string;
  /** Opacity of the marks (0-1) */
  opacity?: number;
  /** Additional CSS classes on the wrapper */
  className?: string;
  /** Aspect ratio for the container, e.g. "16/9" */
  aspectRatio?: string;
}

function CornerMark({
  size,
  color,
}: {
  size: number;
  color: string;
}) {
  const half = size / 2;
  const sw = 0.5;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block"
    >
      <line x1={half} y1={0} x2={half} y2={size} stroke={color} strokeWidth={sw} />
      <line x1={0} y1={half} x2={size} y2={half} stroke={color} strokeWidth={sw} />
      <circle cx={half} cy={half} r={size * 0.2} stroke={color} strokeWidth={sw} fill="none" />
    </svg>
  );
}

export default function RegistrationMarks({
  children,
  inset = 10,
  size = 18,
  color = "rgba(245, 245, 243, 0.5)",
  opacity = 1,
  className = "",
  aspectRatio,
}: RegistrationMarksProps) {
  const containerStyle: React.CSSProperties = {
    position: "relative",
    overflow: "hidden",
    ...(aspectRatio ? { aspectRatio } : {}),
  };

  const markStyle = (
    vertical: "top" | "bottom",
    horizontal: "left" | "right"
  ): React.CSSProperties => ({
    position: "absolute",
    [vertical]: inset,
    [horizontal]: inset,
    zIndex: 10,
    opacity,
    transition: "opacity 0.4s var(--ease-slow)",
  });

  return (
    <div className={`group ${className}`} style={containerStyle}>
      {children}

      {/* Registration marks overlay — decorative only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
        <div style={markStyle("top", "left")}>
          <CornerMark size={size} color={color} />
        </div>
        <div style={markStyle("top", "right")}>
          <CornerMark size={size} color={color} />
        </div>
        <div style={markStyle("bottom", "left")}>
          <CornerMark size={size} color={color} />
        </div>
        <div style={markStyle("bottom", "right")}>
          <CornerMark size={size} color={color} />
        </div>
      </div>
    </div>
  );
}
