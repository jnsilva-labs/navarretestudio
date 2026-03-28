import type { Metadata } from "next";
import WorkPortfolio from "./WorkPortfolio";

export const metadata: Metadata = {
  title: "Selected Works",
  description:
    "Explore our portfolio of residential architecture, renovation, and planning projects across California. Each project begins with listening — to the land, the light, and the people.",
  openGraph: {
    title: "Selected Works | Navarrete Studio",
    description: "Explore our portfolio of residential architecture, renovation, and planning projects across California.",
  },
};

export default function WorkPage() {
  return <WorkPortfolio />;
}
