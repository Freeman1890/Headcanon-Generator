import type { Metadata } from "next";
import { buildLocaleHomeMetadata, LocaleHomePage } from "@/components/LocalePages";

export const metadata: Metadata = buildLocaleHomeMetadata("es");

export default function SpanishHomePage() {
  return <LocaleHomePage locale="es" />;
}
