import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "GEMAK — Desarrollo de Software a Medida | República Dominicana",
    template: "%s | GEMAK",
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
    languages: {
      "es-DO": `${SITE_CONFIG.url}/`,
      es: `${SITE_CONFIG.url}/`,
      "x-default": `${SITE_CONFIG.url}/`,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      {
        url: "/assets/favicon-192x192.png",
        type: "image/png",
        sizes: "192x192",
      },
    ],
    apple: [
      {
        url: "/assets/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.url}/`,
    title: "GEMAK — Desarrollo de Software a Medida | República Dominicana",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/assets/og-gemak.jpg",
        width: 1200,
        height: 630,
        alt: "GEMAK Desarrollo de Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GEMAK — Desarrollo de Software a Medida",
    description: SITE_CONFIG.description,
    images: ["/assets/og-gemak.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-DO"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-white text-ink antialiased">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
