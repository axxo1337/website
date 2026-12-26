import type { Metadata } from "next";

//
// [SECTION] Defines
//

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://axxowastaken.me";

export const defaultOgImage = {
  url: "/images/seo/og-image.webp",
  width: 1200,
  height: 630,
  alt: "aXXo's website banner",
  type: "image/webp",
};

//
// [SECTION] Functions
//

export function createPageMetadata({
  title,
  description,
  path,
}: CreatePageMetadataOptions): Metadata {
  const fullTitle = `${title} - aXXo's website`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      siteName: "aXXo's website",
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultOgImage.url],
      creator: "@axxo1337",
    },
  };
}

//
// [SECTION] Types
//

interface CreatePageMetadataOptions {
  title: string;
  description: string;
  path: string;
}
