"use client";

import { useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { AnimatePresence } from "motion/react";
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

  const filtered = useMemo(() => {
    const items = active === "All" ? itemsForSection(section) : itemsForSection(section).filter((item) => item.category === active);
    return [...items].sort((a, b) => sort === "Recent" ? a.age - b.age : b.count - a.count);
  }, [active, section, sort]);

  return (
    <div className="siteShell">
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={() => setMobileOpen((value) => !value)} onSubscribe={() => setSubscribeOpen(true)} />
      <main className="mainContent">
        <header className="pageHeader">
          <div className="titleLine">
            <span className="online"><i /> 35 <span>online</span></span>
            <h1>{config.title}</h1>
            <p>{config.description}</p>
            <small>Last updated {config.updated}</small>
          </div>
          <div className="controlsRow">
            <div className="filterStrip" aria-label="Filter gallery">
              {["All", ...config.categories].map((category) => (
                <button key={category} className={active === category ? "selected" : ""} onClick={() => setActive(category)}>{category}</button>
              ))}
            </div>
            <label className="sortControl"><SlidersHorizontal size={13} /><select value={sort} onChange={(event) => setSort(event.target.value as "Recent" | "Popular")}><option>Recent</option><option>Popular</option></select><ChevronDown size={12} /></label>
          </div>
        </header>

        <section className="galleryGrid" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => <GalleryCard key={item.slug} item={item} index={index} />)}
          </AnimatePresence>
        </section>
        {filtered.length === 0 && <div className="emptyState">No posts in this category yet.</div>}
      </main>
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </div>
  );
}
