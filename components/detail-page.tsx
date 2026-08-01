"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { useCallback, useState } from "react";
import { motion } from "motion/react";
import type { GalleryItem, SectionSlug } from "@/app/data";
import { navItems } from "@/app/data";
import { Sidebar } from "./sidebar";
import { SubscribeModal } from "./subscribe-modal";

export function DetailPage({ item, section }: { item: GalleryItem; section: SectionSlug }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const toggleMobileMenu = useCallback(() => setMobileOpen((value) => !value), []);
  const openSubscribe = useCallback(() => setSubscribeOpen(true), []);
  const closeSubscribe = useCallback(() => setSubscribeOpen(false), []);
  const back = navItems.find((nav) => nav.slug === section)?.href ?? "/";
  const images = [item.image, "/gallery/pastel-towers.png", "/gallery/explore-farther.png", "/gallery/productivity-dark.png", "/gallery/verdant-finance.png", item.image];

  return (
    <div className="siteShell detailShell">
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={toggleMobileMenu} onSubscribe={openSubscribe} />
      <main className="detailMain" id="main-content">
        <motion.header className="detailHeader" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42 }}>
          <Link href={back} className="backLink"><motion.span whileHover={{ x: -3 }}><ArrowLeft size={15} /></motion.span> Back</Link>
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}><p>{item.category}</p><h1>{item.title}</h1></motion.div>
          <a className="sourceLink" href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">View source <ExternalLink size={14} /></a>
        </motion.header>
        <motion.section className="detailRail" aria-label={`${item.title} screenshots`} initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.065, delayChildren: 0.1 } } }}>
          {images.map((src, index) => (
            <motion.figure key={`${src}-${index}`} variants={{ hidden: { opacity: 0, y: 24, scale: 0.985 }, visible: { opacity: 1, y: 0, scale: 1 } }} transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }} whileHover={{ y: -4 }}>
              <Image src={src} alt={`${item.title} screenshot ${index + 1}`} fill sizes="36vw" loading={index < 2 ? "eager" : "lazy"} />
              <figcaption>{String(index + 1).padStart(2, "0")} <ArrowUpRight size={13} /></figcaption>
            </motion.figure>
          ))}
        </motion.section>
        <motion.footer className="detailFooter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.36 }}><p>{item.count} screenshots · Curated for visual reference</p><Link href={back}>Browse more {section === "app-store-screenshots" ? "apps" : "design"}</Link></motion.footer>
      </main>
      <SubscribeModal open={subscribeOpen} onClose={closeSubscribe} />
    </div>
  );
}
