import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { messages } from "@/content/messages";
import { getDocBySlug, getDocHref, getDocNeighbors, getDocs, getDocSections } from "@/lib/docs";
import { DocsLayout } from "@/components/docs/docs-layout";

export function generateStaticParams() {
  return getDocs("uk")
    .filter((p) => p.slug !== "overview")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug("uk", slug);
  if (!doc) return { title: "Документація — SlateOS" };
  const ukUrl = `https://www.slateinside.com${getDocHref("uk", doc.slug)}`;
  const enUrl = `https://www.slateinside.com${getDocHref("en", doc.twinSlug)}`;
  return {
    title: `${doc.title} — Documentation SlateOS`,
    description: doc.description,
    alternates: { canonical: ukUrl, languages: { uk: ukUrl, en: enUrl } },
  };
}

export default async function UkrainianDocSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug("uk", slug);
  if (!doc) notFound();
  const sections = getDocSections("uk");
  const sidebarDocs = getDocs("uk").map((p) => ({
    slug: p.slug,
    href: getDocHref("uk", p.slug),
    section: p.section,
    title: p.title,
  }));
  const { prev, next } = getDocNeighbors("uk", doc.slug);
  return (
    <DocsLayout
      locale="uk"
      sections={sections}
      sidebarDocs={sidebarDocs}
      current={doc}
      prev={prev ? { title: prev.title, href: getDocHref("uk", prev.slug) } : undefined}
      next={next ? { title: next.title, href: getDocHref("uk", next.slug) } : undefined}
      ui={messages.uk.docsUi}
    />
  );
}
