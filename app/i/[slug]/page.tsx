import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/detail-page";
import { findItem } from "@/app/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = findItem(slug);
  return found ? { title: found.item.title } : {};
}

export default async function ItemPage({ params }: Props) {
  const { slug } = await params;
  const found = findItem(slug);
  if (!found) notFound();
  return <DetailPage item={found.item} section={found.section} />;
}
