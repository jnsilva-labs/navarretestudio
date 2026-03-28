"use client";

/**
 * BlueprintFrame
 *
 * Fixed-position brass crosshair registration marks in all four viewport
 * corners. These persist across the entire site like print registration
 * marks on an architectural drawing sheet — the subtle detail that makes
 * the site feel like an architectural artifact rather than a website.
 *
 * The marks are purely decorative (aria-hidden) and use pointer-events-none
 * so they never interfere with interaction.
 */

interface BlueprintFrameProps {
  /** Inset from viewport edge in pixels */
  inset?: number;
  /** Length of each crosshair arm in pixels */
  size?: number;
  /** Stroke width of crosshair lines */
  strokeWidth?: number;
  /** Color of the crosshair marks */
  color?: string;
  /** Opacity of the marks (0-1) */
  opacity?: number;
}

function CrosshairMark({
  size,
  strokeWidth,
  color,
}: {
  size: number;
  strokeWidth: number;
  color: string;
}) {
  const half = size / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block"
    >
      {/* Vertical line */}
      <line
        x1={half}
        y1={0}
        x2={half}
        y2={size}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      {/* Horizontal line */}
      <line
        x1={0}
        y1={half}
        x2={size}
        y2={half}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      {/* Center circle — the registration target */}
      <circle
        cx={half}
        cy={half}
        r={size * 0.18}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
      />
    </svg>
  );
}

export default function BlueprintFrame({
  inset = 24,
  size = 28,
  strokeWidth = 0.75,
  color = "var(--accent)",
  opacity = 0.35,
}: BlueprintFrameProps) {
  const positionStyle = (
    vertical: "top" | "bottom",
    horizontal: "left" | "right"
  ): React.CSSProperties => ({
    position: "fixed",
    [vertical]: inset,
    [horizontal]: inset,
    zIndex: 9999,
    opacity,
    transition: "opacity 0.6s var(--ease-slow)",
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none"
      style={{ position: "fixed", inset: 0, zIndex: 9999 }}
    >
      {/* Top-left */}
      <div style={positionStyle("top", "left")}>
        <CrosshairMark size={size} strokeWidth={strokeWidth} color={color} />
      </div>

      {/* Top-right */}
      <div style={positionStyle("top", "right")}>
        <CrosshairMark size={size} strokeWidth={strokeWidth} color={color} />
      </div>

      {/* Bottom-left */}
      <div style={positionStyle("bottom", "left")}>
        <CrosshairMark size={size} strokeWidth={strokeWidth} color={color} />
      </div>

      {/* Bottom-right */}
      <div style={positionStyle("bottom", "right")}>
        <CrosshairMark size={size} strokeWidth={strokeWidth} color={color} />
      </div>
    </div>
  );
}
