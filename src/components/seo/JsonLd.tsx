import type { Project } from "@/lib/projects";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Navarrete Studio",
    url: "https://navarretestudio.com",
    logo: "https://navarretestudio.com/logo.png",
    description:
      "Architecture rooted in place, designed for life. California-based firm specializing in residential design since 2010.",
    foundingDate: "2010",
    founder: { "@type": "Person", name: "Gabriela Navarrete" },
    address: {
      "@type": "PostalAddress",
      addressRegion: "CA",
      addressCountry: "US",
    },
    email: "info@navarretestudio.com",
    areaServed: "California",
    knowsAbout: [
      "Residential Architecture",
      "Renovation & Expansion",
      "Planning & Consultation",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProjectJsonLd({ project }: { project: Project }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: project.heroImage.src,
    creator: { "@type": "Organization", name: "Navarrete Studio" },
    locationCreated: { "@type": "Place", name: project.location },
    dateCreated: project.year,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
