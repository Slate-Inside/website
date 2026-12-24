import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { messages } from "@/content/messages";
import { getDocBySlug, getDocHref, getDocNeighbors, getDocs, getDocSections } from "@/lib/docs";
import { DocsLayout } from "@/components/docs/docs-layout";

export function generateMetadata(): Metadata {
  const doc = getDocBySlug("uk");
  return {
    title: doc ? `${doc.title} — SlateOS` : "Документація — SlateOS",
    description: doc?.description ?? "Повна документація SlateOS 1.0.",
    alternates: {
      canonical: "https://www.slateinside.com/uk/docs/",
      languages: { uk: "https://www.slateinside.com/uk/docs/", en: "https://www.slateinside.com/en/docs/" },
    },
  };
}

export default function UkrainianDocsHomePage() {
  const doc = getDocBySlug("uk");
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
