"use client";

import { useCallback, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { itemsForSection, sectionConfig, type SectionSlug } from "@/app/data";
import { Sidebar } from "./sidebar";
import { GalleryCard } from "./gallery-card";
import { SubscribeModal } from "./subscribe-modal";

type SortMode = "Recent" | "Staff picks" | "Popular";

export function GalleryPage({ section }: { section: SectionSlug }) {
  const config = sectionConfig[section];
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState<SortMode>("Recent");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const toggleMobileMenu = useCallback(() => setMobileOpen((value) => !value), []);

  const filtered = useMemo(() => {
    const source = active === "All" ? itemsForSection(section) : itemsForSection(section).filter((item) => item.category === active);
    return [...source].sort((a, b) => {
      if (sort === "Popular") return b.count - a.count || a.age - b.age;
      if (sort === "Staff picks") return (a.age % 3) - (b.age % 3) || a.age - b.age;
      return a.age - b.age;
    });
  }, [active, section, sort]);

  return (
    <div className="siteShell">
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={toggleMobileMenu} onSubscribe={() => setSubscribeOpen(true)} />
      <main className="mainContent" id="main-content">
        <header className="pageHeader">
          <div className="titleLine">
            <h1>{config.title}</h1>
            <p>{config.description}</p>
            <span className="online"><i /> 133 <span>online</span></span>
          </div>
          <div className="controlsRow">
            <div className="filterStrip" aria-label="Filter gallery">
              {["All", ...config.categories].map((category) => (
                <button key={category} className={active === category ? "selected" : ""} onClick={() => setActive(category)} aria-pressed={active === category}>
                  {category}
                </button>
              ))}
            </div>
            <label className="sortControl">
              <span className="srOnly">Sort gallery</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
                <option>Recent</option>
                <option>Staff picks</option>
                <option>Popular</option>
              </select>
              <ChevronDown size={12} aria-hidden="true" />
            </label>
          </div>
        </header>

        <motion.section className="galleryGrid" aria-live="polite" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => <GalleryCard key={item.slug} item={item} index={index} />)}
          </AnimatePresence>
        </motion.section>
        <AnimatePresence>
          {filtered.length === 0 && <motion.div className="emptyState" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>No posts in this category yet.</motion.div>}
        </AnimatePresence>
      </main>
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </div>
  );
}
