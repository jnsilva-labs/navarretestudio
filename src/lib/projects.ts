/**
 * Project Data
 *
 * Centralized project definitions for the portfolio. Each project includes
 * metadata, descriptions, imagery, and material palettes used across the
 * Work listing page and individual project detail pages.
 *
 * All projects now use real project imagery sourced from navarretestudio.com
 * or original photography.
 */

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface MaterialSpec {
  src: string;
  alt: string;
  label: string;
}

export interface GalleryImage extends ProjectImage {
  /** Column span in 12-col grid (4, 6, or 8) */
  colSpan: 4 | 6 | 8;
  /** Viewport height string */
  height: string;
  /** Optional plate label, e.g. "PLATE 01: MAIN ATRIUM" */
  plateLabel?: string;
}

export interface ProjectQuickStat {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  code: string;
  category: "residential" | "commercial" | "renovation";
  year: string;
  location: string;
  area: string;
  phase: string;
  status: string;
  heroImage: ProjectImage;
  excerpt: string;
  description: string;
  detailDescription: string;
  materials: MaterialSpec[];
  gallery: GalleryImage[];
  supportImages: ProjectImage[];
}

export const PROJECTS: Project[] = [
  {
    slug: "palo-alto",
    title: "Palo Alto",
    code: "A-101",
    category: "residential",
    year: "2023",
    location: "Palo Alto, CA",
    area: "4,200 sq ft",
    phase: "Completed",
    status: "Private Residence",
    heroImage: {
      src: "/images/projects/palo-alto/hero/pa-02-courtyard.jpg",
      alt: "Palo Alto residence exterior render with courtyard and modern facade",
    },
    excerpt:
      "A functional layout organized around two wings and a central courtyard.",
    description:
      "A functional layout organized around two wings and a central courtyard. The open-plan living area seamlessly bridges indoor and outdoor spaces — designed for both family life and effortless entertaining.",
    detailDescription:
      "Clean exterior lines, expansive glazing, and a sheltered porch define the modern facade. Inside, a dedicated children's wing offers two rooms connected by a shared bath, while the primary suite includes a generous bedroom, home office, laundry, and a spa-inspired bathroom with walk-in closet. The rear garden extends the living experience outdoors with a private jacuzzi, lush landscaping, outdoor shower, and a separate fitness studio.",
    materials: [
      {
        src: "/images/projects/palo-alto/gallery/pa-06-kitchen-detail.jpg",
        alt: "White oak flooring",
        label: "White Oak",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-08-fireplace.jpg",
        alt: "Brushed bronze hardware",
        label: "Brushed Bronze",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-09-bathroom1.jpg",
        alt: "Venetian plaster walls",
        label: "Venetian Plaster",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-04-interior.jpg",
        alt: "Cast concrete counters",
        label: "Cast Concrete",
      },
    ],
    gallery: [
      {
        src: "/images/projects/palo-alto/gallery/pa-02-courtyard.jpg",
        alt: "Palo Alto courtyard render with open-plan living and folding glass doors",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: COURTYARD",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-01-exterior.jpg",
        alt: "Palo Alto exterior render with modern facade and covered porch",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-03-plan.jpg",
        alt: "Palo Alto floor plan and interior layout overview",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: FLOOR PLAN",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-04-interior.jpg",
        alt: "Palo Alto interior view with open living area",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-06-kitchen-detail.jpg",
        alt: "Palo Alto kitchen with custom cabinetry and island",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 05: KITCHEN",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-05-kitchen-wide.jpg",
        alt: "Palo Alto kitchen detail with breakfast bar",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-07-living.jpg",
        alt: "Palo Alto living room with fireplace and open kitchen beyond",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-08-fireplace.jpg",
        alt: "Palo Alto fireplace detail connecting bar-kitchen and living areas",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 08: FIREPLACE",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-10-bathroom2.jpg",
        alt: "Palo Alto master bathroom with expanded dressing area",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 09: MASTER BATH",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-09-bathroom1.jpg",
        alt: "Palo Alto bathroom with contemporary tile finishes",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-11-bathroom3.jpg",
        alt: "Palo Alto bathroom detail with custom cabinets and tile",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-12-bathroom4.jpg",
        alt: "Palo Alto shower and vanity detail",
        colSpan: 6,
        height: "60vh",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/palo-alto/hero/pa-02-courtyard.jpg",
        alt: "Palo Alto courtyard with folding glass doors and landscaping",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-06-kitchen-detail.jpg",
        alt: "Palo Alto kitchen with custom cabinetry and island",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-07-living.jpg",
        alt: "Palo Alto living room with fireplace and open kitchen beyond",
      },
      {
        src: "/images/projects/palo-alto/gallery/pa-10-bathroom2.jpg",
        alt: "Palo Alto master bathroom with expanded dressing area",
      },
    ],
  },
  {
    slug: "san-mateo",
    title: "25th San Mateo",
    code: "A-102",
    category: "renovation",
    year: "2022",
    location: "San Mateo, CA",
    area: "2,800 sq ft",
    phase: "Completed",
    status: "Renovation",
    heroImage: {
      src: "/images/projects/25th-san-mateo/hero/sm-02-front.jpg",
      alt: "25th San Mateo front elevation with new additions",
    },
    excerpt:
      "A thoughtful expansion of an existing home — adding contemporary elements while honoring the original structure.",
    description:
      "A thoughtful expansion of an existing home — adding contemporary elements while honoring the original structure's character.",
    detailDescription:
      "A ground-level guest suite provides comfort and privacy for visitors, while the second-floor open kitchen and family room creates an expansive gathering space for daily life. Bi-fold doors dissolve the boundary between the family room and terrace, extending the living experience seamlessly outdoors.",
    materials: [
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-12-detail1.jpg",
        alt: "Reclaimed timber beams",
        label: "Reclaimed Timber",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-13-detail2.jpg",
        alt: "Oxidized steel accents",
        label: "Oxidized Steel",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-06-kitchen.jpg",
        alt: "Honed limestone tiles",
        label: "Honed Limestone",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-14-bath.jpg",
        alt: "Board-formed concrete",
        label: "Board-formed Concrete",
      },
    ],
    gallery: [
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-02-front.jpg",
        alt: "San Mateo front elevation with new additions integrated",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: FRONT ELEVATION",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-01-exterior.jpg",
        alt: "San Mateo exterior view showing original and new structure",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-03-side.jpg",
        alt: "San Mateo side elevation with addition visible",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: SIDE ELEVATION",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-04-entrance.jpg",
        alt: "San Mateo entry approach detail",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-06-kitchen.jpg",
        alt: "San Mateo open kitchen on second level",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 05: KITCHEN",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-05-guest.jpg",
        alt: "San Mateo first-level guest suite",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-07-family-room.jpg",
        alt: "San Mateo family room with terrace connection",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 07: FAMILY ROOM",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-08-terrace.jpg",
        alt: "San Mateo terrace with bi-fold doors open",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-10-bedroom.jpg",
        alt: "San Mateo third-level master bedroom",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 09: MASTER SUITE",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-09-staircase.jpg",
        alt: "San Mateo interior staircase connecting levels",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-15-interior.jpg",
        alt: "San Mateo interior detail with cohesive finishes",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-17-elevation.jpg",
        alt: "San Mateo full elevation drawing",
        colSpan: 6,
        height: "60vh",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/25th-san-mateo/hero/sm-02-front.jpg",
        alt: "San Mateo front elevation showing integration of old and new",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-07-family-room.jpg",
        alt: "San Mateo family room with terrace connection",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-06-kitchen.jpg",
        alt: "San Mateo open kitchen on second level",
      },
      {
        src: "/images/projects/25th-san-mateo/gallery/sm-10-bedroom.jpg",
        alt: "San Mateo third-level master bedroom",
      },
    ],
  },
  {
    slug: "rosegarden",
    title: "Rosegarden",
    code: "A-103",
    category: "renovation",
    year: "2024",
    location: "San Jose, CA",
    area: "3,200 sq ft",
    phase: "In Progress",
    status: "Residential Renovation",
    heroImage: {
      src: "/images/projects/rosegarden/hero/rg-02-front.jpg",
      alt: "Rosegarden Mediterranean home with second-story addition and covered porch",
    },
    excerpt:
      "An open-concept reimagining that unifies kitchen, dining, and living areas into a single, flowing social space.",
    description:
      "An open-concept reimagining that unifies kitchen, dining, and living areas into a single, flowing social space — bathed in natural light through expansive glazing and glass doors.",
    detailDescription:
      "The design preserves the home's Mediterranean heritage — stucco walls, clay tile roofing, and arched windows — while adding a second story that integrates seamlessly with the original structure. A welcoming covered porch with exposed wood beams and a handcrafted front door creates an inviting threshold between public and private life.",
    materials: [
      {
        src: "/images/projects/rosegarden/gallery/rg-09-detail.jpg",
        alt: "Terra cotta roof tile",
        label: "Clay Tile",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-12-countertop.jpg",
        alt: "Hand-troweled stucco finish",
        label: "Stucco",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-11-backsplash.jpg",
        alt: "Douglas fir beams",
        label: "Douglas Fir",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-08-island.jpg",
        alt: "Wrought iron detail",
        label: "Wrought Iron",
      },
    ],
    gallery: [
      {
        src: "/images/projects/rosegarden/gallery/rg-02-front.jpg",
        alt: "Rosegarden front elevation with Mediterranean facade and second-story addition",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: FRONT ELEVATION",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-01-exterior.jpg",
        alt: "Rosegarden exterior with stucco walls and clay tile roof",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-03-side.jpg",
        alt: "Rosegarden side elevation showing integration of old and new",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: SIDE VIEW",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-04-porch.jpg",
        alt: "Rosegarden covered porch with decorative wood beams",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 04: ENTRY PORCH",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-07-kitchen.jpg",
        alt: "Rosegarden open-concept kitchen with custom cabinetry and island",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 05: KITCHEN",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-06-kitchen-view.jpg",
        alt: "Rosegarden kitchen view with natural light from glass doors",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-08-island.jpg",
        alt: "Rosegarden central island with seating and soapstone countertop",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 07: ISLAND DETAIL",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-10-appliances.jpg",
        alt: "Rosegarden professional-grade appliances and custom cabinetry",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-14-overview.jpg",
        alt: "Rosegarden kitchen overview with glass backsplash and soapstone counters",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 09: KITCHEN OVERVIEW",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-11-backsplash.jpg",
        alt: "Rosegarden glass backsplash and countertop detail",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-13-range.jpg",
        alt: "Rosegarden range and hood detail",
        colSpan: 6,
        height: "60vh",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/rosegarden/hero/rg-02-front.jpg",
        alt: "Rosegarden Mediterranean facade with covered porch",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-07-kitchen.jpg",
        alt: "Rosegarden open-concept kitchen renovation",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-04-porch.jpg",
        alt: "Rosegarden covered porch with decorative wood beams",
      },
      {
        src: "/images/projects/rosegarden/gallery/rg-08-island.jpg",
        alt: "Rosegarden central island with seating and soapstone countertop",
      },
    ],
  },
  {
    slug: "pacific-grove",
    title: "Pacific Grove",
    code: "A-104",
    category: "residential",
    year: "2024",
    location: "Pacific Grove, CA",
    area: "3,800 sq ft",
    phase: "In Progress",
    status: "Private Residence",
    heroImage: {
      src: "/images/projects/pacific-grove/hero/DJI_0442.jpg",
      alt: "Pacific Grove coastal residence aerial view with ocean beyond",
    },
    excerpt:
      "A coastal retreat where architecture and landscape dissolve into one continuous experience.",
    description:
      "A coastal retreat where architecture and landscape dissolve into one continuous experience. Floor-to-ceiling glazing frames the Monterey Bay, while natural materials anchor the home in its site.",
    detailDescription:
      "Perched on a bluff overlooking the Pacific, this residence embraces the drama of its coastal setting. Deep overhangs shield against western sun while framing views of migrating whales and kelp forests below. The material palette — weathered cedar, honed basalt, and patinated copper — responds to salt air and sea fog.",
    materials: [
      {
        src: "/images/projects/pacific-grove/gallery/DSC00462.jpg",
        alt: "Weathered cedar siding",
        label: "Weathered Cedar",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00263.jpg",
        alt: "Patinated copper flashing",
        label: "Patinated Copper",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00459.jpg",
        alt: "Honed basalt countertops",
        label: "Honed Basalt",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00440.jpg",
        alt: "Marine-grade steel railing",
        label: "Marine Steel",
      },
    ],
    gallery: [
      {
        src: "/images/projects/pacific-grove/gallery/Pacific_Grove.jpg",
        alt: "Pacific Grove rear facade with glass railing balcony and mature cypress tree",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: REAR ELEVATION",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DJI_0407.jpg",
        alt: "Pacific Grove living room seen through floor-to-ceiling glazing at dusk",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00447.jpg",
        alt: "Pacific Grove dining and kitchen with pendant lighting and oak floors",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: DINING & KITCHEN",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00553.jpg",
        alt: "Pacific Grove upper terrace with outdoor fireplace and ocean views",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00462.jpg",
        alt: "Pacific Grove galley kitchen with marble backsplash and under-cabinet lighting",
        colSpan: 4,
        height: "50vh",
        plateLabel: "PLATE 05: KITCHEN DETAIL",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00263.jpg",
        alt: "Pacific Grove spa bathroom with soaking tub and illuminated niches",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00440.jpg",
        alt: "Pacific Grove kitchen appliance wall with integrated coffee station",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00587.jpg",
        alt: "Pacific Grove living room with built-in bar and warm ambient lighting",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 08: LIVING ROOM",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00309.jpg",
        alt: "Pacific Grove staircase with illuminated handrail and glass balustrade",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00459.jpg",
        alt: "Pacific Grove coffee niche detail with natural stone backsplash",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DJI_0423.jpg",
        alt: "Pacific Grove aerial view showing full property and coastal setting",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 11: SITE OVERVIEW",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/pacific-grove/hero/DJI_0407.jpg",
        alt: "Pacific Grove interior seen through glazing at twilight",
      },
      {
        src: "/images/projects/pacific-grove/hero/DSC00553.jpg",
        alt: "Pacific Grove terrace with outdoor fireplace overlooking the Pacific",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00447.jpg",
        alt: "Pacific Grove dining and kitchen with pendant lighting and oak floors",
      },
      {
        src: "/images/projects/pacific-grove/gallery/DSC00587.jpg",
        alt: "Pacific Grove living room with built-in bar and warm ambient lighting",
      },
    ],
  },
  {
    slug: "santa-cruz",
    title: "Santa Cruz",
    code: "A-105",
    category: "residential",
    year: "2025",
    location: "Santa Cruz, CA",
    area: "2,600 sq ft",
    phase: "Design Development",
    status: "Private Residence",
    heroImage: {
      src: "/images/projects/santa-cruz/hero/DSC00141.jpg",
      alt: "Santa Cruz open-plan kitchen and living with vaulted ceiling and walnut cabinetry",
    },
    excerpt:
      "A hillside dwelling that threads through a grove of coastal redwoods, touching the earth lightly.",
    description:
      "A hillside dwelling that threads through a grove of coastal redwoods, touching the earth lightly. Elevated platforms and cantilevered volumes minimize site disturbance while maximizing connection to the forest canopy.",
    detailDescription:
      "The home steps down the hillside in three distinct volumes — arrival, living, and sleeping — connected by glazed bridges that frame views of the surrounding redwood grove. Passive ventilation and deep roof overhangs create comfort without mechanical systems, while rain-screen cladding ages gracefully in the maritime climate.",
    materials: [
      {
        src: "/images/projects/santa-cruz/gallery/DSC00107.jpg",
        alt: "Redwood rain-screen cladding",
        label: "Redwood Cladding",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00190.jpg",
        alt: "Cor-ten steel fascia",
        label: "Cor-ten Steel",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00127.jpg",
        alt: "Concrete pier foundations",
        label: "Exposed Concrete",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00197.jpg",
        alt: "Standing seam zinc roof",
        label: "Standing Seam Zinc",
      },
    ],
    gallery: [
      {
        src: "/images/projects/santa-cruz/gallery/DSC00105.jpg",
        alt: "Santa Cruz kitchen with walnut cabinetry and marble island",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: KITCHEN",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00107.jpg",
        alt: "Santa Cruz marble countertop detail with walnut cabinets",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00108.jpg",
        alt: "Santa Cruz kitchen island with cooktop and bar seating",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: ISLAND DETAIL",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00116.jpg",
        alt: "Santa Cruz kitchen workspace with walnut and marble finishes",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00127.jpg",
        alt: "Santa Cruz custom walnut credenza with stepped floor transition",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00147.jpg",
        alt: "Santa Cruz split-level living and kitchen with pendant lighting",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 06: SPLIT LEVEL",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00182.jpg",
        alt: "Santa Cruz glass railing detail between kitchen and hallway",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00190.jpg",
        alt: "Santa Cruz sink detail with marble countertop and garden view",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00197.jpg",
        alt: "Santa Cruz pantry with walnut cabinetry and open shelving",
        colSpan: 4,
        height: "50vh",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/santa-cruz/hero/DSC00105.jpg",
        alt: "Santa Cruz kitchen overview with walnut and marble",
      },
      {
        src: "/images/projects/santa-cruz/hero/DSC00135.jpg",
        alt: "Santa Cruz built-in shelving and split-level kitchen beyond",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00116.jpg",
        alt: "Santa Cruz kitchen workspace with walnut and marble finishes",
      },
      {
        src: "/images/projects/santa-cruz/gallery/DSC00147.jpg",
        alt: "Santa Cruz split-level living and kitchen with pendant lighting",
      },
    ],
  },
  {
    slug: "running-springs",
    title: "Running Springs",
    code: "A-106",
    category: "residential",
    year: "2025",
    location: "Running Springs, CA",
    area: "3,400 sq ft",
    phase: "Schematic Design",
    status: "Private Residence",
    heroImage: {
      src: "/images/projects/running-springs/hero/DSC00818.jpg",
      alt: "Running Springs double-height entry with open staircase and art-filled walls",
    },
    excerpt:
      "A mountain retreat where heavy timber and stone meet expansive glass, framing the San Bernardino peaks.",
    description:
      "A mountain retreat where heavy timber and stone meet expansive glass, framing the San Bernardino peaks. Designed for all seasons — deep porches for summer, radiant floors and a massive fireplace for snow-bound winters.",
    detailDescription:
      "Sited on a gentle south-facing slope at 6,000 feet, the home orients its primary living spaces toward the mountain vista. A double-height great room anchored by a native stone chimney serves as the heart of the home, while an outdoor living room under a heavy timber pergola extends the season.",
    materials: [
      {
        src: "/images/projects/running-springs/gallery/DSC00800.jpg",
        alt: "Heavy timber framing",
        label: "Heavy Timber",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00788.jpg",
        alt: "Native fieldstone masonry",
        label: "Native Fieldstone",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00805.jpg",
        alt: "Wide-plank pine flooring",
        label: "Pine Plank",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00784.jpg",
        alt: "Blackened steel hardware",
        label: "Blackened Steel",
      },
    ],
    gallery: [
      {
        src: "/images/projects/running-springs/gallery/DSC00788.jpg",
        alt: "Running Springs kitchen with white quartz island and warm timber cabinetry",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: KITCHEN",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00784.jpg",
        alt: "Running Springs kitchen dining nook with mountain window views",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00800.jpg",
        alt: "Running Springs island detail with timber and quartz waterfall edge",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: ISLAND DETAIL",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00805.jpg",
        alt: "Running Springs kitchen with bar stools and pine-framed windows",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00812.jpg",
        alt: "Running Springs open staircase with cable railing and timber treads",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 05: STAIRCASE",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/running-springs/hero/DSC00788.jpg",
        alt: "Running Springs kitchen with timber cabinetry and quartz island",
      },
      {
        src: "/images/projects/running-springs/hero/DSC00812.jpg",
        alt: "Running Springs dramatic staircase with double-height volume",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00800.jpg",
        alt: "Running Springs island detail with timber and quartz waterfall edge",
      },
      {
        src: "/images/projects/running-springs/gallery/DSC00805.jpg",
        alt: "Running Springs kitchen with bar stools and pine-framed windows",
      },
    ],
  },
  {
    slug: "joanne-dr",
    title: "Joanne Dr",
    code: "A-107",
    category: "residential",
    year: "2025",
    location: "San Jose, CA",
    area: "2,400 sq ft",
    phase: "Concept Design",
    status: "Private Residence",
    heroImage: {
      src: "/images/projects/joanne-dr/hero/DSC00715.jpg",
      alt: "Joanne Dr open kitchen with sage green cabinetry and exposed beam ceiling",
    },
    excerpt:
      "A compact urban residence that maximizes light and openness on a constrained suburban lot.",
    description:
      "A compact urban residence that maximizes light and openness on a constrained suburban lot. Strategic clerestory windows and a central light well bring daylight deep into the plan.",
    detailDescription:
      "Working within the constraints of a standard 60-foot lot, the design creates a sense of spaciousness through vertical volume and borrowed light. A central courtyard — visible from every room — serves as the home's organizing principle, while a rooftop deck captures distant views of the Diablo Range.",
    materials: [
      {
        src: "/images/projects/joanne-dr/gallery/DSC00729.jpg",
        alt: "Smooth trowel stucco",
        label: "Smooth Stucco",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00685.jpg",
        alt: "Anodized aluminum window frames",
        label: "Anodized Aluminum",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00709.jpg",
        alt: "European white oak interior",
        label: "European White Oak",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00715.jpg",
        alt: "Polished concrete floors",
        label: "Polished Concrete",
      },
    ],
    gallery: [
      {
        src: "/images/projects/joanne-dr/gallery/DSC00717.jpg",
        alt: "Joanne Dr kitchen with walnut island and sage cabinetry",
        colSpan: 8,
        height: "80vh",
        plateLabel: "PLATE 01: KITCHEN",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00729.jpg",
        alt: "Joanne Dr Miele induction cooktop detail on quartz countertop",
        colSpan: 4,
        height: "50vh",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00738.jpg",
        alt: "Joanne Dr outdoor dining patio with string lights and plantings",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 03: OUTDOOR LIVING",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00685.jpg",
        alt: "Joanne Dr powder room with fluted wall panel and floating vanity",
        colSpan: 6,
        height: "60vh",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00709.jpg",
        alt: "Joanne Dr primary bathroom with walnut vanity and glass shower",
        colSpan: 6,
        height: "60vh",
        plateLabel: "PLATE 05: PRIMARY BATH",
      },
    ],
    supportImages: [
      {
        src: "/images/projects/joanne-dr/hero/DSC00717.jpg",
        alt: "Joanne Dr kitchen with sage green cabinetry and walnut island",
      },
      {
        src: "/images/projects/joanne-dr/hero/DSC00738.jpg",
        alt: "Joanne Dr outdoor patio with dining area and string lights",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00685.jpg",
        alt: "Joanne Dr powder room with fluted wall panel and floating vanity",
      },
      {
        src: "/images/projects/joanne-dr/gallery/DSC00709.jpg",
        alt: "Joanne Dr primary bathroom with walnut vanity and glass shower",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project | undefined {
  const currentIndex = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) return undefined;
  return PROJECTS[(currentIndex + 1) % PROJECTS.length];
}

export function getAllSlugs(): string[] {
  return PROJECTS.map((p) => p.slug);
}

export function getProjectsByCategory(
  category: "all" | "residential" | "commercial" | "renovation"
): Project[] {
  if (category === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.category === category);
}
