import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryPage } from "@/components/gallery-page";
import { sectionConfig, validSection } from "@/app/data";

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  if (!validSection(section) || section === "design") return {};
  return { title: sectionConfig[section].title, description: sectionConfig[section].description };
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!validSection(section) || section === "design") notFound();
  return <GalleryPage section={section} />;
}
