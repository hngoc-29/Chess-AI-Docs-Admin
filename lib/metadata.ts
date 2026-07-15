import { Metadata } from "next";
import { siteConfig } from "./config";

interface PageMetadataProps {
    title?: string;
    description?: string;
    image?: string;
    path?: string;
    noIndex?: boolean;
}

/**
 * Generate metadata for a page with full SEO and OpenGraph support
 */
export function generateMetadata({
    title,
    description = siteConfig.description,
    image = siteConfig.ogImage,
    path = "",
    noIndex = false,
}: PageMetadataProps = {}): Metadata {
    const fullTitle = title
        ? `${title} | ${siteConfig.name}`
        : siteConfig.name;

    const url = `${siteConfig.url}${path}`;
    const imageUrl = image.startsWith("http")
        ? image
        : `${siteConfig.url}${image}`;

    return {
        title: fullTitle,
        description,
        // siteConfig is `as const`, so `keywords` is a readonly tuple;
        // Next.js's Metadata.keywords wants a plain mutable string[].
        keywords: [...siteConfig.keywords],
        authors: [{ name: siteConfig.author }],
        creator: siteConfig.author,
        publisher: siteConfig.author,

        metadataBase: new URL(siteConfig.url),
        alternates: {
            canonical: url,
        },

        robots: noIndex
            ? { index: false, follow: false }
            : { index: true, follow: true },

        openGraph: {
            type: "website",
            url,
            title: fullTitle,
            description,
            siteName: siteConfig.name,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: fullTitle,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [imageUrl],
            creator: "@chessonline",
        },

        icons: {
            icon: "/favicon.ico",
            shortcut: "/favicon-16x16.png",
            apple: "/apple-touch-icon.png",
        },

        manifest: "/site.webmanifest",
    };
}

/**
 * Generate JSON-LD structured data for homepage
 */
export function generateHomeJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": siteConfig.name,
        "description": siteConfig.description,
        "url": siteConfig.url,
        "applicationCategory": "Game",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "15234",
        },
    };
}
