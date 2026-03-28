import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PROJECTS,
  getProjectBySlug,
  getNextProject,
  getAllSlugs,
} from "@/lib/projects";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RegistrationMarks from "@/components/blueprint/RegistrationMarks";
import { ProjectJsonLd } from "@/components/seo/JsonLd";
import ProjectHero from "./ProjectHero";
import MaterialStrip from "./MaterialStrip";
import ProjectGallery from "./ProjectGallery";

/* ─────────────────────────────────────────────
   Static Generation
   ───────────────────────────────────────────── */

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description.slice(0, 160),
    openGraph: {
      title: `${project.title} | Navarrete Studio`,
      description: project.description.slice(0, 160),
      images: [{ url: project.heroImage.src, alt: project.title }],
    },
  };
}

/* ─────────────────────────────────────────────
   Page Component
   ───────────────────────────────────────────── */

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);

  const quickStats = [
    { label: "Location", value: project.location },
    { label: "Area", value: project.area },
    { label: "Phase", value: project.phase },
    { label: "Status", value: project.status },
  ];

  return (
    <article>
      <ProjectJsonLd project={project} />
      {/* ─── Hero: Full-bleed with gradient overlay ─── */}
      <ProjectHero project={project} quickStats={quickStats} />

      {/* ─── Structural Logic Section ─── */}
      <section
        style={{
          padding: "var(--spacing-section) 0",
          maxWidth: "1800px",
          margin: "0 auto",
          paddingLeft: "4vw",
          paddingRight: "4vw",
        }}
      >
        <ScrollReveal>
          <div className="flex items-center w-full py-8">
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(to right, transparent 0%, var(--accent) 100%)",
                opacity: 0.35,
              }}
            />
            <div className="mx-6">
              <div
                className="border px-5 py-2.5 flex items-center gap-3"
                style={{
                  borderColor: "var(--accent)",
                  background: "var(--bg-light)",
                }}
              >
                <span
                  className="text-annotation tracking-[0.2em]"
                  style={{ color: "var(--accent)" }}
                >
                  SEC-001
                </span>
                <span
                  className="text-figure tracking-[0.15em]"
                  style={{ color: "var(--text-muted)" }}
                >
                  / LONGITUDINAL
                </span>
              </div>
            </div>
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(to left, transparent 0%, var(--accent) 100%)",
                opacity: 0.35,
              }}
            />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[4vw] items-center">
          <ScrollReveal delay={0.1}>
            <div>
              <h2
                className="font-display uppercase"
                style={{
                  fontWeight: 700,
                  lineHeight: 0.9,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  marginBottom: "2rem",
                }}
              >
                Structural
                <br />
                Logic
              </h2>
              <p
                className="text-text-muted"
                style={{
                  maxWidth: "440px",
                  lineHeight: 1.7,
                  fontSize: "1rem",
                }}
              >
                {project.description}
              </p>
              {project.detailDescription && (
                <p
                  className="text-text-muted mt-6"
                  style={{
                    maxWidth: "440px",
                    lineHeight: 1.7,
                    fontSize: "0.95rem",
                    opacity: 0.8,
                  }}
                >
                  {project.detailDescription}
                </p>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div
              className="relative"
              style={{
                background: "#fff",
                padding: "4vw",
                border: "1px solid rgba(200, 169, 126, 0.2)",
              }}
            >
              {/* Registration marks in corners */}
              <div
                className="absolute text-annotation"
                style={{
                  top: "1rem",
                  left: "1rem",
                  color: "var(--accent)",
                  fontFamily: "monospace",
                  fontSize: "0.7rem",
                }}
                aria-hidden="true"
              >
                &#x2316;
              </div>
              <div
                className="absolute text-annotation"
                style={{
                  top: "1rem",
                  right: "1rem",
                  color: "var(--accent)",
                  fontFamily: "monospace",
                  fontSize: "0.7rem",
                }}
                aria-hidden="true"
              >
                &#x2316;
              </div>
              <div
                className="absolute text-annotation"
                style={{
                  bottom: "1rem",
                  left: "1rem",
                  color: "var(--accent)",
                  fontFamily: "monospace",
                  fontSize: "0.7rem",
                }}
                aria-hidden="true"
              >
                &#x2316;
              </div>
              <div
                className="absolute text-annotation"
                style={{
                  bottom: "1rem",
                  right: "1rem",
                  color: "var(--accent)",
                  fontFamily: "monospace",
                  fontSize: "0.7rem",
                }}
                aria-hidden="true"
              >
                &#x2316;
              </div>

              <Image
                src={project.supportImages[0].src}
                alt={project.supportImages[0].alt}
                width={800}
                height={600}
                className="w-full h-auto"
                style={{
                  filter: "grayscale(1) contrast(1.1)",
                  mixBlendMode: "multiply",
                }}
              />

              <p
                className="text-figure text-text-muted mt-4"
                style={{ letterSpacing: "0.15em" }}
              >
                FIG. 4.2: GROUND FLOOR PERIMETER STUDY
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Materials / Tactile Section (dark bg) ─── */}
      <section
        style={{
          backgroundColor: "var(--bg-dark)",
          color: "var(--text-light)",
          padding: "var(--spacing-section) 0",
        }}
      >
        <div
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 4vw",
          }}
        >
          <ScrollReveal>
            <div className="flex items-center w-full py-8">
              <div
                className="flex-1 h-px"
                style={{ background: "white", opacity: 0.1 }}
              />
              <div className="mx-6">
                <div
                  className="border px-5 py-2.5"
                  style={{
                    borderColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  <span
                    className="text-annotation tracking-[0.2em]"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    MAT-SPEC-04
                  </span>
                </div>
              </div>
              <div
                className="flex-1 h-px"
                style={{ background: "white", opacity: 0.1 }}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2
              className="font-display uppercase"
              style={{
                fontWeight: 700,
                lineHeight: 0.9,
                fontSize: "clamp(2rem, 4vw, 3rem)",
              }}
            >
              The Tactile
              <br />
              Dialogue
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <MaterialStrip materials={project.materials} />
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Gallery Section ─── */}
      <section
        style={{
          padding: "var(--spacing-section) 0",
          maxWidth: "1800px",
          margin: "0 auto",
          paddingLeft: "4vw",
          paddingRight: "4vw",
        }}
      >
        <ScrollReveal>
          <div className="flex items-center w-full py-8">
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(to right, transparent 0%, var(--accent) 100%)",
                opacity: 0.35,
              }}
            />
            <div className="mx-6">
              <div
                className="border px-5 py-2.5"
                style={{
                  borderColor: "var(--blueprint-line)",
                  background: "var(--bg-light)",
                }}
              >
                <span
                  className="text-annotation tracking-[0.2em]"
                  style={{ color: "var(--accent)" }}
                >
                  PHOTO-MANIFEST / V-C
                </span>
              </div>
            </div>
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(to left, transparent 0%, var(--accent) 100%)",
                opacity: 0.35,
              }}
            />
          </div>
        </ScrollReveal>

        <ProjectGallery gallery={project.gallery} />
      </section>

      {/* ─── Next Project Footer ─── */}
      {nextProject && (
        <footer
          style={{
            backgroundColor: "var(--bg-dark)",
            color: "var(--text-light)",
            padding: "10vh 4vw",
            textAlign: "center",
          }}
        >
          <ScrollReveal>
            <p
              className="text-caption"
              style={{ color: "rgba(245, 245, 243, 0.5)" }}
            >
              Next Project
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="font-display uppercase no-underline inline-block mt-6 transition-opacity duration-300 hover:opacity-70"
              style={{
                fontSize: "clamp(2rem, 5vw, 4rem)",
                color: "var(--accent)",
                fontWeight: 700,
                lineHeight: 0.9,
              }}
            >
              {nextProject.title}
            </Link>
          </ScrollReveal>
        </footer>
      )}
    </article>
  );
}
