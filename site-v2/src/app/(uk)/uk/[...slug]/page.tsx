import { LegacyPage } from "@/components/legacy-page";
import { legacyMetadata, legacyParams } from "@/lib/legacy";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() { return legacyParams("uk"); }

export async function generateMetadata({ params }: Props) {
  return legacyMetadata(`/uk/${(await params).slug.join("/")}/`, "uk");
}

export default async function Page({ params }: Props) {
  return <LegacyPage pathname={`/uk/${(await params).slug.join("/")}/`} />;
}
