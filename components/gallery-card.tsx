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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.018, 0.16), ease: [0.2, 0, 0, 1], layout: { duration: 0.28, ease: [0.2, 0, 0, 1] } }}
    >
      <Link href={`/i/${item.slug}`} className="mediaCard" aria-label={`View ${item.title} screenshots`} style={{ aspectRatio: String(item.aspect) }}>
        {item.video ? (
          <video src={item.video} poster={item.image} autoPlay muted loop playsInline preload={index < 5 ? "auto" : "metadata"} aria-hidden="true" />
        ) : (
          <Image src={item.image} alt="" fill sizes="(max-width: 699px) 50vw, (max-width: 939px) 33vw, (max-width: 1179px) 25vw, 20vw" priority={index < 5} />
        )}
        <span className="countBadge">{item.count}</span>
        {item.icon && <span className="appIcon"><Image src={item.icon} width={28} height={28} alt="" /></span>}
        <span className="openBadge"><ArrowUpRight size={14} /></span>
      </Link>
    </motion.article>
  );
}
