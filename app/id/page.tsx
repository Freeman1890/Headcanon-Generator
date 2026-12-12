import type { Metadata } from "next";
import { buildLocaleHomeMetadata, LocaleHomePage } from "@/components/LocalePages";

export const metadata: Metadata = buildLocaleHomeMetadata("id");

export default function IndonesianHomePage() {
  return <LocaleHomePage locale="id" />;
}
