import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import type { SystemSolution } from "@/data/systems";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  imageAlt = "GEMAK Desarrollo de Software",
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  const socialTitle = absoluteTitle
    ? title
    : `${title} | ${SITE_CONFIG.brandName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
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
      canonical: canonicalUrl,
      languages: {
        "es-DO": canonicalUrl,
        es: canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.brandName,
      url: canonicalUrl,
      title: socialTitle,
      description,
      images: [
        {
          url: "/assets/og-gemak.jpg",
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/assets/og-gemak.jpg"],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.brandName,
    alternateName: ["GEMAK Desarrollo de Software", "GEMAK Dev", "gemak.dev"],
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.primaryEmail,
    telephone: SITE_CONFIG.whatsappInternational,
    areaServed: {
      "@type": "Country",
      name: SITE_CONFIG.country,
    },
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_CONFIG.url}/#logo`,
      url: `${SITE_CONFIG.url}/assets/favicon-512x512.png`,
      contentUrl: `${SITE_CONFIG.url}/assets/favicon-512x512.png`,
      width: 512,
      height: 512,
      caption: SITE_CONFIG.brandName,
    },
    image: {
      "@id": `${SITE_CONFIG.url}/#logo`,
    },
    sameAs: SITE_CONFIG.socials.map((s) => s.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    url: `${SITE_CONFIG.url}/`,
    name: SITE_CONFIG.brandName,
    alternateName: ["gemak.dev", "GEMAK Dev", "GEMAK Desarrollo de Software"],
    description: SITE_CONFIG.description,
    inLanguage: "es-DO",
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };
}

export function serviceJsonLd(system: SystemSolution) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/sistemas/${system.slug}#service`,
    name: system.name,
    description: system.seoDescription,
    serviceType: system.category,
    url: `${SITE_CONFIG.url}/sistemas/${system.slug}`,
    provider: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: SITE_CONFIG.country,
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
