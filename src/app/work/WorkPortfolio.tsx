"use client";

/**
 * WorkPortfolio — Scrollytelling portfolio page with category filtering.
 *
 * Section header "01 / Selected Works", filter bar with brass underline
 * on active filter, and a vertical scroll-through of all projects using
 * the existing ProjectBlock component. Each project links to its detail page.
 *
 * Blueprint dividers separate each project block.
 */

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type Project } from "@/lib/projects";
import Divider from "@/components/blueprint/Divider";
import RegistrationMarks from "@/components/blueprint/RegistrationMarks";
import TitleBlock from "@/components/blueprint/TitleBlock";
import FigureLabel from "@/components/blueprint/FigureLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";

type CategoryFilter = "all" | "residential" | "commercial" | "renovation";

const FILTERS: { label: string; value: CategoryFilter }[] = [
  { label: "All", value: "all" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Renovation", value: "renovation" },
];

function ProjectEntry({
  project,
  index,
  reverse,
}: {
  project: Project;
  index: number;
  reverse: boolean;
}) {
  return (
    <article className="relative" style={{ padding: "10vh 0" }}>
      {/* Blueprint divider */}
      <ScrollReveal>
        <Divider label={project.code} />
      </ScrollReveal>

      {/* Two-column project grid */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-[3vw] items-start"
        style={{ direction: reverse ? "rtl" : "ltr" }}
      >
        {/* Column 1: Hero image + Title block */}
        <div style={{ direction: "ltr" }}>
          <ScrollReveal delay={0.1}>
            <Link
              href={`/work/${project.slug}`}
              className="block group no-underline"
            >
              <RegistrationMarks aspectRatio="16/10" inset={16} size={18}>
                <Image
                  src={project.heroImage.src}
                  alt={project.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[800ms] group-hover:scale-[1.02]"
                  style={{
                    transitionTimingFunction:
                      "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-bg-dark/0 group-hover:bg-bg-dark/20 transition-colors duration-500 z-[5] flex items-center justify-center">
                  <span className="text-caption text-text-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 tracking-[0.2em]">
                    View Project
                  </span>
                </div>
              </RegistrationMarks>
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div
              className="mt-8 pt-6"
              style={{
                borderTop: "1px solid rgba(200, 169, 126, 0.3)",
              }}
            >
              <TitleBlock
                title={project.title}
                metadata={[
                  { label: "Type", value: project.category.charAt(0).toUpperCase() + project.category.slice(1) },
                  { label: "Location", value: project.location },
                  { label: "Year", value: project.year },
                  { label: "Area", value: project.area },
                ]}
              />
              <Link
                href={`/work/${project.slug}`}
                className="inline-block mt-6 text-caption no-underline transition-colors duration-300 hover:text-accent-hover"
                style={{ color: "var(--accent)" }}
              >
                View Full Project &rarr;
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Column 2: Two supporting images */}
        <div style={{ direction: "ltr", paddingTop: "2rem" }}>
          <ScrollReveal delay={0.3}>
            <div className="grid grid-cols-2 gap-[1.5vw]">
              {project.supportImages.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden group/support"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-all duration-[600ms] filter grayscale-[30%] group-hover/support:grayscale-0 group-hover/support:scale-[1.02]"
                    style={{
                      transitionTimingFunction:
                        "cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                  <FigureLabel number={i + 1} />
                </div>
              ))}
            </div>

            {/* Excerpt text */}
            <p
              className="text-text-muted mt-6"
              style={{
                maxWidth: "440px",
                lineHeight: 1.7,
                fontSize: "0.95rem",
              }}
            >
              {project.excerpt}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </article>
  );
}

export default function WorkPortfolio() {
  const [activeFilter, setActiveFilter] =
    useState<CategoryFilter>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <main>
      {/* Page hero — minimal, letting the work speak */}
      <section
        className="relative flex items-end"
        style={{
          height: "60vh",
          minHeight: "400px",
          backgroundColor: "var(--bg-dark)",
          padding: "4vw",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(var(--blueprint-line) 1px, transparent 1px), linear-gradient(90deg, var(--blueprint-line) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 w-full" style={{ maxWidth: "1800px", margin: "0 auto" }}>
          <p
            className="text-caption mb-4"
            style={{ color: "rgba(245, 245, 243, 0.5)" }}
          >
            01 / Portfolio
          </p>
          <h1
            className="font-display uppercase text-text-light"
            style={{
              fontWeight: 700,
              lineHeight: 0.9,
              fontSize: "clamp(3rem, 8vw, 7rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Selected
            <br />
            Works
          </h1>
        </div>
      </section>

      {/* Filter bar + Projects */}
      <section
        style={{
          backgroundColor: "var(--bg-light)",
          paddingTop: "8vh",
          paddingBottom: "15vh",
        }}
      >
        <div
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 4vw",
          }}
        >
          {/* Filter bar */}
          <ScrollReveal>
            <div
              className="flex flex-wrap gap-6 pb-8 mb-4"
              style={{
                borderBottom: "1px solid var(--blueprint-line)",
              }}
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className="relative text-caption pb-2 transition-colors duration-300 cursor-pointer bg-transparent border-none"
                  style={{
                    color:
                      activeFilter === filter.value
                        ? "var(--accent)"
                        : "var(--text-muted)",
                  }}
                  role="tab"
                  aria-selected={activeFilter === filter.value}
                >
                  {filter.label}
                  {/* Active underline */}
                  <span
                    className="absolute bottom-0 left-0 h-[2px] transition-all duration-500"
                    style={{
                      width:
                        activeFilter === filter.value ? "100%" : "0%",
                      backgroundColor: "var(--accent)",
                      transitionTimingFunction:
                        "cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Project entries */}
          <div>
            {filteredProjects.map((project, i) => (
              <ProjectEntry
                key={project.slug}
                project={project}
                index={i}
                reverse={i % 2 === 1}
              />
            ))}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-muted text-caption">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
