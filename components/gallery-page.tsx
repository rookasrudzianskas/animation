"use client";

import { useCallback, useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { itemsForSection, sectionConfig, type SectionSlug } from "@/app/data";
import { Sidebar } from "./sidebar";
import { GalleryCard } from "./gallery-card";
import { SubscribeModal } from "./subscribe-modal";

export function GalleryPage({ section }: { section: SectionSlug }) {
  const config = sectionConfig[section];
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState<"Recent" | "Popular">("Recent");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const toggleMobileMenu = useCallback(() => setMobileOpen((value) => !value), []);
  const openSubscribe = useCallback(() => setSubscribeOpen(true), []);
  const closeSubscribe = useCallback(() => setSubscribeOpen(false), []);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.25 });

  const filtered = useMemo(() => {
    const items = active === "All" ? itemsForSection(section) : itemsForSection(section).filter((item) => item.category === active);
    return [...items].sort((a, b) => sort === "Recent" ? a.age - b.age : b.count - a.count);
  }, [active, section, sort]);

  return (
    <div className="siteShell">
      <motion.div className="scrollProgress" style={{ scaleX: smoothProgress }} aria-hidden="true" />
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={toggleMobileMenu} onSubscribe={openSubscribe} />
      <main className="mainContent" id="main-content">
        <motion.header className="pageHeader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.42 }}>
          <motion.div className="titleLine" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.055 } } }}>
            <span className="online"><i /> 35 <span>online</span></span>
            <motion.h1 variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }}>{config.title}</motion.h1>
            <motion.p variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }}>{config.description}</motion.p>
            <motion.small variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>Last updated {config.updated}</motion.small>
          </motion.div>
          <motion.div className="controlsRow" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.12 }}>
            <div className="filterStrip" aria-label="Filter gallery">
              {["All", ...config.categories].map((category) => (
                <motion.button
                  key={category}
                  className={active === category ? "selected" : ""}
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                  whileTap={{ scale: 0.96 }}
                >
                  {active === category && <motion.span className="filterIndicator" layoutId="active-filter" transition={{ type: "spring", stiffness: 520, damping: 42 }} />}
                  <span className="filterLabel">{category}</span>
                </motion.button>
              ))}
            </div>
            <label className="sortControl"><span className="srOnly">Sort gallery</span><SlidersHorizontal size={13} /><select value={sort} onChange={(event) => setSort(event.target.value as "Recent" | "Popular")}><option>Recent</option><option>Popular</option></select><ChevronDown size={12} /></label>
          </motion.div>
        </motion.header>

        <motion.section className="galleryGrid" aria-live="polite" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => <GalleryCard key={item.slug} item={item} index={index} />)}
          </AnimatePresence>
        </motion.section>
        <AnimatePresence>{filtered.length === 0 && <motion.div className="emptyState" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>No posts in this category yet. Try another discipline.</motion.div>}</AnimatePresence>
      </main>
      <SubscribeModal open={subscribeOpen} onClose={closeSubscribe} />
    </div>
  );
}
