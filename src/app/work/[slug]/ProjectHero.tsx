"use client";

/**
 * ProjectHero — Full-viewport hero section for individual project pages.
 *
 * Full-bleed image with gradient overlay, massive project title,
 * and a quick stats grid with brass divider. Includes a "Close Project"
 * back link that overlays the hero.
 *
 * Follows the Variant projects-react-app.js export patterns exactly.
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ProjectHeroProps {
  project: Project;
  quickStats: { label: string; value: string }[];
}

export default function ProjectHero({
  project,
  quickStats,
}: ProjectHeroProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animation after a brief delay
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden flex items-end"
      style={{
        height: "100vh",
        backgroundColor: "var(--bg-dark)",
      }}
    >
      {/* Background image */}
      <Image
        src={project.heroImage.src}
        alt={project.heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover transition-transform duration-[2s]"
        style={{
          filter: "brightness(0.7)",
          transform: loaded ? "scale(1)" : "scale(1.05)",
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,15,15,0) 40%, rgba(15,15,15,0.85) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Back link — below nav on mobile, top-right on desktop */}
      <Link
        href="/work"
        className="absolute top-[70px] right-[5vw] md:top-[2vw] md:right-[4vw] z-20 flex items-center gap-2 no-underline text-text-light transition-opacity duration-300 hover:opacity-70"
        style={{
          fontSize: "0.85rem",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        <span aria-hidden="true">&larr;</span>
        Close Project
      </Link>

      {/* Hero content */}
      <div
        className="relative z-10 w-full"
        style={{
          padding: "clamp(1.25rem, 4vw, 4vw)",
          color: "var(--text-light)",
        }}
      >
        {/* Category / Year caption */}
        <div
          className="text-caption mb-3 transition-all duration-[1.2s]"
          style={{
            color: "rgba(245, 245, 243, 0.7)",
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
          }}
        >
          {project.category.charAt(0).toUpperCase() +
            project.category.slice(1)}{" "}
          / {project.year}
        </div>

        {/* Massive project title */}
        <h1
          className="font-display uppercase transition-all duration-[1.4s]"
          style={{
            fontWeight: 700,
            lineHeight: 0.9,
            fontSize: "clamp(2.75rem, 12vw, 10rem)",
            marginBottom: "2rem",
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: "0.1s",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
          }}
        >
          {project.title}
        </h1>

        {/* Quick stats grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-y-4 pt-8 transition-all duration-[1.6s]"
          style={{
            borderTop: "1px solid rgba(245, 245, 243, 0.2)",
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: "0.25s",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
          }}
        >
          {quickStats.map((stat) => (
            <div key={stat.label}>
              <p
                className="text-caption"
                style={{ color: "rgba(245, 245, 243, 0.5)" }}
              >
                {stat.label}
              </p>
              <p className="mt-1" style={{ color: "var(--text-light)" }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
