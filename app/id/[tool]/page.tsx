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
    return { title: "Halaman tidak ditemukan | Headcanon Generator" };
  }
  return buildLocaleToolMetadata("id", tool);
}

export default async function IndonesianToolPage({ params }: PageProps) {
  const { tool } = await params;
  if (!isLocalizedToolSlug(tool)) notFound();
  return <LocaleToolPage locale="id" slug={tool} />;
}
