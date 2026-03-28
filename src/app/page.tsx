import Link from "next/link";
import VideoHero from "@/components/sections/VideoHero";
import ProjectSpread from "@/components/sections/ProjectSpread";
import BlueprintTransition from "@/components/blueprint/BlueprintTransition";
import BlueprintDetails from "@/components/blueprint/BlueprintDetails";
import BlueprintStamp from "@/components/blueprint/BlueprintStamps";
import CompassArc from "@/components/blueprint/CompassArc";
import GridPulseWrapper from "@/components/blueprint/GridPulseWrapper";
import PhilosophyQuote from "@/components/sections/PhilosophyQuote";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PROJECTS } from "@/lib/projects";

/**
 * Home Page
 *
 * Editorial filmstrip layout: VideoHero → 5 unique project spreads
 * separated by animated blueprint transitions → philosophy → services.
 *
 * "Drafting in Motion" system:
 * - Hero: SVG architectural elevation draws over the drone video
 * - Grid pulse: background grid breathes as you scroll through projects
 * - Blueprint details: contextual architectural fragments in the margins
 * - Compass arc: drafting compass sweeps during the perspective transition
 * - Blueprint stamps: playful easter eggs at key scroll positions
 *
 * Featured projects (in order):
 * 1. Pacific Grove  → cinematic
 * 2. Palo Alto      → split
 * 3. Rosegarden     → grid
 * 4. Santa Cruz     → panoramic
 * 5. Running Springs→ immersive
 */

const pacificGrove = PROJECTS.find((p) => p.slug === "pacific-grove")!;
const paloAlto = PROJECTS.find((p) => p.slug === "palo-alto")!;
const rosegarden = PROJECTS.find((p) => p.slug === "rosegarden")!;
const santaCruz = PROJECTS.find((p) => p.slug === "santa-cruz")!;
const runningsprings = PROJECTS.find((p) => p.slug === "running-springs")!;

export default function Home() {
  return (
    <main>
      {/* Hero — full viewport with drone video + blueprint elevation overlay */}
      <VideoHero />

      {/* Selected Projects — editorial filmstrip with blueprint transitions */}
      <GridPulseWrapper
        id="projects"
        style={{
          backgroundColor: "var(--bg-light)",
          paddingTop: "12vh",
          paddingBottom: "6vh",
        }}
      >
        {/* Section header */}
        <div
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 4vw",
          }}
        >
          <ScrollReveal>
            <div
              className="flex items-start gap-[4vw]"
              style={{ marginBottom: "6vh" }}
            >
              <span className="font-display text-[1rem] text-accent font-bold">
                01
              </span>
              <div>
                <h2
                  className="font-display uppercase"
                  style={{
                    fontWeight: 700,
                    lineHeight: 0.9,
                    letterSpacing: "-0.02em",
                    fontSize: "clamp(2.5rem, 5vw, 5rem)",
                  }}
                >
                  Selected Works
                </h2>
                <p className="text-caption text-text-muted mt-4">
                  Residential &middot; Commercial &middot; Renovation &middot;
                  Planning
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Project 1: Pacific Grove — Cinematic + roof detail */}
        <div className="relative">
          <ProjectSpread variant="cinematic" project={pacificGrove} />
          <BlueprintDetails variant="roof" side="right" />
        </div>

        {/* Transition 1 */}
        <BlueprintTransition label="A-102" variant="horizontal" />

        {/* Project 2: Palo Alto — Split + window detail */}
        <div className="relative">
          <ProjectSpread variant="split" project={paloAlto} />
          <BlueprintDetails variant="window" side="left" />
        </div>

        {/* Transition 2 + REV. A stamp */}
        <div className="relative">
          <BlueprintTransition label="A-103" variant="grid" />
          <div className="absolute top-1/2 right-[6vw] -translate-y-1/2">
            <BlueprintStamp text="REV. A" rotation={2} />
          </div>
        </div>

        {/* Project 3: Rosegarden — Grid + door detail */}
        <div className="relative">
          <ProjectSpread variant="grid" project={rosegarden} />
          <BlueprintDetails variant="door" side="right" />
        </div>

        {/* Transition 3 — with compass arc overlay */}
        <div className="relative">
          <BlueprintTransition label="A-104" variant="perspective" />
          <CompassArc />
        </div>

        {/* Project 4: Santa Cruz — Panoramic + stair detail */}
        <div className="relative">
          <ProjectSpread variant="panoramic" project={santaCruz} />
          <BlueprintDetails variant="stair" side="left" />
        </div>

        {/* Transition 4 + PRELIMINARY stamp */}
        <div className="relative">
          <BlueprintTransition label="A-105" variant="elevation" />
          <div className="absolute top-1/2 left-[6vw] -translate-y-1/2">
            <BlueprintStamp text="PRELIMINARY" rotation={-1.5} />
          </div>
        </div>

        {/* Project 5: Running Springs — Immersive + foundation detail */}
        <div className="relative">
          <ProjectSpread variant="immersive" project={runningsprings} />
          <BlueprintDetails variant="foundation" side="right" />
        </div>

        {/* View all projects CTA */}
        <div
          style={{
            maxWidth: "1800px",
            margin: "0 auto",
            padding: "0 4vw",
          }}
        >
          <ScrollReveal>
            <div className="text-center pt-[6vh] pb-[3vh]">
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 no-underline text-caption transition-colors duration-300 hover:text-accent-hover"
                style={{ color: "var(--accent)" }}
              >
                Explore the full portfolio
                <span
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </GridPulseWrapper>

      {/* Philosophy — dark interlude with word-by-word reveal */}
      <div className="relative">
        <PhilosophyQuote />
        <div className="absolute bottom-[8vh] right-[4vw]">
          <BlueprintStamp text="APPROVED" rotation={-3} />
        </div>
      </div>

      {/* Services — 3-column expertise grid */}
      <div className="relative">
        <ServicesGrid />
        <div className="absolute top-[15vh] left-[4vw]">
          <BlueprintStamp text="NOT FOR CONSTRUCTION" rotation={1} />
        </div>
      </div>
    </main>
  );
}
