import Main from "@/components/layout/Main";
import Section from "@/components/layout/Section";
import YouTubeVideo from "@/components/page/Video/YouTubeVideo";
import SubscribeCTA from "@/components/page/Videos/SubscribeCTA";
import ContentNavigation from "@/components/ui/ContentNavigation";
import PostStatusIndicator from "@/components/ui/PostStatusIndicator";
import TableOfContents from "@/components/ui/TableOfContents";
import JsonLd from "@/components/ui/JsonLd";
import { getVideoJsonLd } from "@/lib/server/jsonld";
import {
  contentExists,
  getAdjacentContent,
  getAllContentMetadata,
  getContentMetadata,
  MDXMetadata,
} from "@/lib/server/mdx";
import { Metadata } from "next";
import { notFound } from "next/navigation";

//
// [SECTION] Content
//

export async function generateStaticParams() {
  const videos = await getAllContentMetadata("video");
  return videos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (!contentExists("video", slug)) {
    return {};
  }

  const post = await import(`@/app/(videos)/video/[slug]/${slug}.mdx`);
  const metadata: MDXMetadata = post.metadata;

  if (metadata.status === "DRAFT") {
    return {};
  }

  const thumbnailUrl = metadata.thumbnailPath
    ? metadata.thumbnailPath.replace(/\.avif$/, ".webp")
    : "/images/seo/og-image.webp";

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.tags,
    authors: [{ name: "aXXo" }],
    alternates: {
      canonical: `/video/${slug}`,
    },
    openGraph: {
      type: "video.other",
      title: metadata.title,
      description: metadata.description,
      url: `/video/${slug}`,
      images: [
        {
          url: thumbnailUrl,
          width: 1200,
          height: 630,
          alt: `${metadata.title} thumbnail`,
        },
      ],
      videos: metadata.youtubeId
        ? [
            {
              url: `https://www.youtube.com/watch?v=${metadata.youtubeId}`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
      images: [thumbnailUrl],
    },
  };
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;

  if (!contentExists("video", slug)) {
    notFound();
  }

  const post = await import(`@/app/(videos)/video/[slug]/${slug}.mdx`);
  const MDXContent = post.default;
  const metadata: MDXMetadata = post.metadata;
  const contentMetadata = getContentMetadata("video", slug);

  if (metadata.status === "DRAFT" && process.env.NODE_ENV === "production") {
    notFound();
  }

  const { prev, next } = await getAdjacentContent("video", slug);

  return (
    <Main
      title={metadata.title}
      createdAt={new Date(metadata.createdAt)}
      updatedAt={new Date(metadata.updatedAt)}
      readingTime={contentMetadata?.readingTime}
    >
      <JsonLd schema={getVideoJsonLd({ ...metadata, slug })} />
      <PostStatusIndicator status={metadata.status} />
      <div>
        <YouTubeVideo
          className="mt-8 md:mt-14"
          id={metadata.youtubeId}
          thumbnailPath={metadata.thumbnailPath}
        />
      </div>
      <Section subtitle="What's this video about?" title="Overview">
        <div>
          <MDXContent />
        </div>
      </Section>
      <TableOfContents />
      <ContentNavigation contentType="video" prev={prev} next={next} />
      <hr className="mt-8 sm:mt-10 w-full border-white/20" />
      <SubscribeCTA />
    </Main>
  );
}

//
// [SECTION] Types
//

interface Props {
  params: Promise<{ slug: string }>;
}
