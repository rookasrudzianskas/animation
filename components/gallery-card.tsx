"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { GalleryItem } from "@/app/data";

export function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <motion.article
      layout
      className="galleryItem"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.018, 0.22) }}
    >
      <Link href={`/i/${item.slug}`} className="mediaCard" aria-label={`View post: ${item.title}`}>
        <Image src={item.image} alt="" fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 20vw" loading={index < 5 ? "eager" : "lazy"} />
        <span className="countBadge">{item.count}</span>
        <span className="openBadge"><ArrowUpRight size={15} /></span>
        <span className="cardLabel"><strong>{item.title}</strong><small>{item.category}</small></span>
      </Link>
    </motion.article>
  );
}
