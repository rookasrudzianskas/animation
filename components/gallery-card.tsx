"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { GalleryItem } from "@/app/data";
import { TransitionLink } from "./route-motion";

const LIGHTBOX_SPRING = { type: "spring" as const, bounce: 0.15, duration: 0.45 };

export function GalleryCard({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen?: (item: GalleryItem, trigger: HTMLAnchorElement) => boolean }) {
  return (
    <motion.article
      layout
      className="galleryItem"
      initial={false}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1], layout: { duration: 0.28, ease: [0.2, 0, 0, 1] } }}
    >
      <TransitionLink
        href={`/i/${item.slug}`}
        className="mediaCard"
        data-gallery-item={item.id}
        aria-label={`View ${item.title} screenshots`}
        style={{ aspectRatio: String(item.aspect) }}
        onClick={(event) => {
          if (onOpen?.(item, event.currentTarget)) event.preventDefault();
        }}
      >
        <motion.span className="mediaVisual" layoutId={`gallery-media-${item.id}`} transition={LIGHTBOX_SPRING}>
          {item.video ? (
            <video src={item.video} poster={item.image} autoPlay muted loop playsInline preload={index < 5 ? "auto" : "metadata"} aria-hidden="true" />
          ) : (
            <Image src={item.image} alt="" fill sizes="(max-width: 699px) 50vw, (max-width: 939px) 33vw, (max-width: 1179px) 25vw, 20vw" priority={index < 5} />
          )}
        </motion.span>
        <span className="countBadge">{item.count}</span>
        {item.icon && <span className="appIcon"><Image src={item.icon} width={28} height={28} alt="" /></span>}
        <span className="openBadge"><ArrowUpRight size={14} /></span>
      </TransitionLink>
    </motion.article>
  );
}
