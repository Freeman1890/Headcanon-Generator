import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildLocaleToolMetadata, LocaleToolPage } from "@/components/LocalePages";
import { isLocalizedToolSlug, LOCALIZED_TOOL_SLUGS } from "@/lib/locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALIZED_TOOL_SLUGS.map((tool) => ({ tool }));
}

interface PageProps {
  params: Promise<{ tool: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool } = await params;
  if (!isLocalizedToolSlug(tool)) {
    return { title: "No encontrado | Headcanon Generator" };
  }
  return buildLocaleToolMetadata("es", tool);
}

export default async function SpanishToolPage({ params }: PageProps) {
  const { tool } = await params;
  if (!isLocalizedToolSlug(tool)) notFound();
  return <LocaleToolPage locale="es" slug={tool} />;
}
