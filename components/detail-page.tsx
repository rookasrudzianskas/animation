"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Check, ExternalLink } from "lucide-react";
import { useCallback, useState } from "react";
import { motion } from "motion/react";
import { detailMediaForItem, type GalleryItem, type SectionSlug } from "@/app/data";
import { Sidebar } from "./sidebar";
import { SubscribeModal } from "./subscribe-modal";

export function DetailPage({ item, section }: { item: GalleryItem; section: SectionSlug }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const toggleMobileMenu = useCallback(() => setMobileOpen((value) => !value), []);
  const images = detailMediaForItem(item);

  return (
    <div className="siteShell detailShell">
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={toggleMobileMenu} onSubscribe={() => setSubscribeOpen(true)} />
      <main className="detailMain" id="main-content">
        <motion.aside className="detailMeta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.28 }}>
          <Link className="detailSectionLink" href="/app-store-screenshots">App Screenshots</Link>
          <div className="detailTitleRow">
            <h1>{item.title}</h1>
            <button className={saved ? "saveButton saved" : "saveButton"} onClick={() => setSaved((value) => !value)} aria-pressed={saved}>
              {saved ? <Check size={13} /> : <Bookmark size={13} />}{saved ? "Saved" : "Save"}
            </button>
          </div>

          <div className="sourceIdentity">
            {item.icon && <Image src={item.icon} width={42} height={42} alt="" />}
            <div><strong>{item.title}</strong><span>App Store</span></div>
          </div>
          <p className="itemDescription">{item.description}</p>
          <div className="detailFacts"><span>4 weeks ago</span><span>{item.count} screenshots</span></div>

          <dl className="detailDefinition">
            <div><dt>Source</dt><dd><a href={item.source} target="_blank" rel="noreferrer">App Store <ExternalLink size={11} /></a></dd></div>
            <div><dt>Category</dt><dd>{item.category}</dd></div>
            <div><dt>Style</dt><dd className="tagList"><span>Clean</span><span>Editorial</span><span>Minimal</span></dd></div>
            <div><dt>Color</dt><dd className="colorList"><i className="swatchLight" /><i className="swatchDark" /><i className="swatchAccent" /></dd></div>
          </dl>
        </motion.aside>

        <motion.section className="detailRail" aria-label={`${item.title} screenshots`} initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045 } } }}>
          {images.map((src, index) => (
            <motion.figure key={`${src}-${index}`} variants={{ hidden: { opacity: 0, x: 12 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}>
              {index === 0 && item.video ? (
                <video src={item.video} poster={item.image} autoPlay muted loop playsInline preload="auto" aria-label={`${item.title} screenshot animation`} />
              ) : src.startsWith("http") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt={`${item.title} screenshot ${index + 1}`} loading={index < 2 ? "eager" : "lazy"} />
              ) : (
                <Image src={src} alt={`${item.title} screenshot ${index + 1}`} fill sizes="(max-width: 700px) 78vw, 380px" priority={index < 2} />
              )}
            </motion.figure>
          ))}
        </motion.section>
      </main>
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </div>
  );
}
