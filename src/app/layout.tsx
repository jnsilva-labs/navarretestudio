import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import BlueprintFrame from "@/components/blueprint/BlueprintFrame";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://navarretestudio.com'),
  title: {
    default: 'Navarrete Studio | Architecture & Design',
    template: '%s | Navarrete Studio',
  },
  description: 'Architecture rooted in place, designed for life. Navarrete Studio is a California-based architecture firm specializing in residential design, renovation, and master planning since 2010.',
  keywords: ['architecture', 'residential architecture', 'California architect', 'custom homes', 'renovation', 'Navarrete Studio', 'Gabriela Navarrete', 'home design', 'architectural planning'],
  authors: [{ name: 'Navarrete Studio' }],
  creator: 'Navarrete Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://navarretestudio.com',
    siteName: 'Navarrete Studio',
    title: 'Navarrete Studio | Architecture & Design',
    description: 'Architecture rooted in place, designed for life. California-based firm specializing in residential design since 2010.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Navarrete Studio - Architecture & Design' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Navarrete Studio | Architecture & Design',
    description: 'Architecture rooted in place, designed for life.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: {},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-bg-light text-text-main font-body antialiased overflow-x-hidden">
        <OrganizationJsonLd />
        <BlueprintFrame />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
