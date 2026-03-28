"use client";

/**
 * MaterialStrip — Horizontal material palette with expand-on-hover.
 *
 * Each item starts at flex: 1 and expands to flex: 2 on hover with
 * a smooth 0.8s ease transition. Material names are rotated -90deg
 * and positioned at the bottom-left of each strip.
 *
 * Follows the MaterialItem pattern from the Variant export exactly.
 */

import { useState } from "react";
import Image from "next/image";
import type { MaterialSpec } from "@/lib/projects";

interface MaterialStripProps {
  materials: MaterialSpec[];
}

function MaterialItem({ src, alt, label }: MaterialSpec) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden cursor-pointer"
      style={{
        flex: hovered ? 2 : 1,
        transition: "flex 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover"
      />

      {/* Subtle darkening overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 100%)",
          opacity: hovered ? 0.9 : 0.6,
        }}
        aria-hidden="true"
      />

      {/* Rotated material label */}
      <span
        className="absolute z-[2] whitespace-nowrap text-caption"
        style={{
          bottom: "2rem",
          left: "2rem",
          color: "white",
          transform: "rotate(-90deg)",
          transformOrigin: "left bottom",
          fontSize: "0.75rem",
          letterSpacing: "0.2em",
          fontWeight: 500,
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function MaterialStrip({ materials }: MaterialStripProps) {
  return (
    <div
      className="flex gap-[1vw]"
      style={{
        height: "clamp(300px, 60vh, 700px)",
        marginTop: "5vh",
      }}
    >
      {materials.map((material) => (
        <MaterialItem key={material.label} {...material} />
      ))}
    </div>
  );
}
