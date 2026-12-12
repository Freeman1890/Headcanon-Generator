import type { Metadata } from "next";
import { buildLocaleHomeMetadata, LocaleHomePage } from "@/components/LocalePages";

export const metadata: Metadata = buildLocaleHomeMetadata("pt");

export default function PortugueseHomePage() {
  return <LocaleHomePage locale="pt" />;
}
