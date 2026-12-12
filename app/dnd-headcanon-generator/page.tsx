import { SpecialtyGeneratorPage, specialtyGeneratorMetadata } from "@/components/SpecialtyGeneratorPage";

export const metadata = specialtyGeneratorMetadata("dnd-headcanon-generator");

export default function DndHeadcanonGeneratorPage() {
  return <SpecialtyGeneratorPage slug="dnd-headcanon-generator" />;
}
