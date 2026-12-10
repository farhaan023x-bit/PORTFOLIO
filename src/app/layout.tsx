import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/layout/providers";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = localFont({
  src: "../fonts/dm-sans-latin.woff2",
  weight: "100 900",
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.site.url),
  title: portfolio.site.title,
  description: portfolio.site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: portfolio.site.title,
    description: portfolio.site.description,
    siteName: portfolio.site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.site.title,
    description: portfolio.site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
    { media: "(prefers-color-scheme: light)", color: "#FFFCFB" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.site.name,
  jobTitle: portfolio.site.jobTitle,
  url: portfolio.site.url,
  email: `mailto:${portfolio.contact.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: portfolio.site.alumniOf,
  },
  sameAs: [
    portfolio.socials.github.url,
    portfolio.socials.linkedin.url,
    portfolio.socials.leetcode.url,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-fg min-h-dvh antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-fg)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>
          <div aria-hidden="true" className="noise-overlay" />
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
