"use client";

/**
 * ProjectGallery — 12-column masonry grid with PLATE labels.
 *
 * Items have varying column spans (4, 6, 8) and heights. On hover,
 * images scale(1.05) with a smooth 1.2s transition. PLATE labels
 * appear as small monospace badges in the bottom-right corner.
 *
 * Registration marks (⌖) appear in the top-left of the first item.
 *
 * Follows the GalleryItem pattern from the Variant export.
 */

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/lib/projects";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ProjectGalleryProps {
  gallery: GalleryImage[];
}

function GalleryItem({
  src,
  alt,
  colSpan,
  height,
  plateLabel,
  showMark,
}: GalleryImage & { showMark?: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden"
      style={{
        gridColumn: `span ${colSpan}`,
        height,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`(max-width: 768px) 100vw, ${Math.round((colSpan / 12) * 100)}vw`}
        className="object-cover block"
        style={{
          transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
          transform: hovered ? "scale(1.05)" : "scale(1)",
        }}
      />

      {/* Registration mark on first image */}
      {showMark && (
        <div
          className="absolute z-10"
          style={{
            top: "1.5rem",
            left: "1.5rem",
            color: "white",
            fontFamily: "monospace",
            fontSize: "0.7rem",
          }}
          aria-hidden="true"
        >
          &#x2316;
        </div>
      )}

      {/* PLATE label */}
      {plateLabel && (
        <span
          className="absolute z-10"
          style={{
            bottom: "1rem",
            right: "1rem",
            color: "white",
            background: "rgba(0, 0, 0, 0.4)",
            padding: "0.5rem 0.75rem",
            fontSize: "0.6rem",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            backdropFilter: "blur(4px)",
          }}
        >
          {plateLabel}
        </span>
      )}
    </div>
  );
}

export default function ProjectGallery({ gallery }: ProjectGalleryProps) {
  return (
    <div
      className="grid gap-[2vw]"
      style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
    >
      {gallery.map((item, i) => (
        <ScrollReveal
          key={i}
          delay={i * 0.1}
          className="contents"
          style={{ display: "contents" }}
        >
          <GalleryItem {...item} showMark={i === 0} />
        </ScrollReveal>
      ))}
    </div>
  );
}
