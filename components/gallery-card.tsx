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
      layoutId={`card-${item.slug}`}
      className="galleryItem"
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.975, transition: { duration: 0.16 } }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.992 }}
      transition={{ duration: 0.46, delay: Math.min(index * 0.026, 0.24), ease: [0.16, 1, 0.3, 1], layout: { duration: 0.34, ease: [0.25, 1, 0.5, 1] } }}
    >
      <Link href={`/i/${item.slug}`} className="mediaCard" aria-label={`View post: ${item.title}`}>
        <Image src={item.image} alt="" fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 20vw" loading={index < 5 ? "eager" : "lazy"} />
        <motion.span className="countBadge" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: Math.min(index * 0.026, 0.24) + 0.18, duration: 0.28 }}>{item.count}</motion.span>
        <span className="openBadge"><ArrowUpRight size={15} /></span>
        <span className="cardLabel"><strong>{item.title}</strong><small>{item.category}</small></span>
      </Link>
    </motion.article>
  );
}
