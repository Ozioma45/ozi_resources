import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideLayout } from "@/components/guides/GuideLayout";
import { publishedGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Only published, template-based guides get a page. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedGuides().filter((g) => g.content).map((g) => ({ slug: g.slug }));
}

const find = (slug: string) => publishedGuides().find((g) => g.slug === slug && g.content);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = find((await params).slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    image: guide.ogImage,
    published: guide.datePublished,
  });
}

export default async function GuidePage({ params }: Props) {
  const guide = find((await params).slug);
  if (!guide?.content) notFound();
  const content = (await guide.content()).default;
  return <GuideLayout guide={guide} content={content} />;
}
