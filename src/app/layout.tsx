import type { Metadata } from "next";
import { JetBrains_Mono, Mona_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import Header from "@/components/layout/Header";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

const siteUrl = "https://brilian-porto.vercel.app";
const siteDescription =
  "Portfolio of a Full-Stack Developer & UI/UX Designer from UGM.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Brilian Fatih Wicaksono — Full-Stack Developer & UI/UX Designer",
  description: siteDescription,
  openGraph: {
    title: "Brilian Fatih Wicaksono — Full-Stack Developer & UI/UX Designer",
    description: siteDescription,
    url: siteUrl,
    siteName: "Brilian Fatih Wicaksono",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Brilian Fatih Wicaksono — Full-Stack Developer & UI/UX Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brilian Fatih Wicaksono — Full-Stack Developer & UI/UX Designer",
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Brilian Fatih Wicaksono",
  url: siteUrl,
  image: `${siteUrl}/foto.jpg`,
  description: siteDescription,
  jobTitle: "Software Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Gadjah Mada",
  },
  sameAs: ["https://github.com/brilianfatihwicaksono2005-code"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-obsidian-950 font-sans text-alabaster-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScrollProvider>
          <ScrollProgress />
          <Header />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
