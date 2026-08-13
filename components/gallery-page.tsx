"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { itemsForSection, sectionConfig, type SectionSlug } from "@/app/data";
import { Sidebar } from "./sidebar";
import { GalleryCard } from "./gallery-card";
import { GalleryLightbox, type MediaHandoff } from "./gallery-lightbox";
import { SubscribeModal } from "./subscribe-modal";

type SortMode = "Recent" | "Staff picks" | "Popular";

export function GalleryPage({ section }: { section: SectionSlug }) {
  const config = sectionConfig[section];
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState<SortMode>("Recent");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoHandoff, setVideoHandoff] = useState<MediaHandoff | null>(null);
  const [desktopLightbox, setDesktopLightbox] = useState(false);
  const pausedFeedVideos = useRef<Array<{ video: HTMLVideoElement; wasPaused: boolean }>>([]);
  const reduceMotion = useReducedMotion();
  const toggleMobileMenu = useCallback(() => setMobileOpen((value) => !value), []);

  const filtered = useMemo(() => {
    const source = active === "All" ? itemsForSection(section) : itemsForSection(section).filter((item) => item.category === active);
    return [...source].sort((a, b) => {
      if (sort === "Popular") return b.count - a.count || a.age - b.age;
      if (sort === "Staff picks") return (a.age % 3) - (b.age % 3) || a.age - b.age;
      return a.age - b.age;
    });
  }, [active, section, sort]);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setDesktopLightbox(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const slug = event.state?.recentLightbox ? event.state.slug : null;
      const nextIndex = slug ? filtered.findIndex((item) => item.slug === slug) : -1;
      if (nextIndex < 0 && lightboxIndex !== null) {
        const currentItem = filtered[lightboxIndex];
        const targetVideo = document.querySelector<HTMLVideoElement>(".lightboxFrame video");
        const sourceVideo = currentItem ? document.querySelector<HTMLVideoElement>(`[data-gallery-item="${currentItem.id}"] video`) : null;
        if (targetVideo && sourceVideo) sourceVideo.currentTime = targetVideo.currentTime;
      }
      setLightboxIndex(nextIndex >= 0 ? nextIndex : null);
      if (nextIndex < 0) document.title = `${config.title} — Recent`;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [config.title, filtered, lightboxIndex]);

  const openLightbox = useCallback((item: (typeof filtered)[number], trigger: HTMLAnchorElement) => {
    if (!desktopLightbox) return false;
    const nextIndex = filtered.findIndex((candidate) => candidate.id === item.id);
    if (nextIndex < 0) return false;
    const sourceVideo = trigger.querySelector("video");
    pausedFeedVideos.current = [...document.querySelectorAll<HTMLVideoElement>(".galleryGrid video")].map((video) => ({ video, wasPaused: video.paused }));
    pausedFeedVideos.current.forEach(({ video }) => video.pause());
    const sourceRect = trigger.querySelector<HTMLElement>(".mediaVisual")?.getBoundingClientRect() ?? trigger.getBoundingClientRect();
    setVideoHandoff({
      itemId: item.id,
      currentTime: sourceVideo?.currentTime ?? 0,
      sourceRect: { x: sourceRect.x, y: sourceRect.y, width: sourceRect.width, height: sourceRect.height },
    });
    trigger.blur();
    window.history.pushState({ recentLightbox: true, slug: item.slug }, "", `/i/${item.slug}`);
    document.title = `${item.title} — Recent`;
    document.documentElement.dataset.lightboxOpen = "true";
    setLightboxIndex(nextIndex);
    return true;
  }, [desktopLightbox, filtered]);

  const restoreFeedVideos = useCallback(() => {
    pausedFeedVideos.current.forEach(({ video, wasPaused }) => {
      if (!wasPaused) void video.play().catch(() => undefined);
    });
    pausedFeedVideos.current = [];
    setVideoHandoff(null);
  }, []);

  const lightboxOpen = lightboxIndex !== null;
  const feedTransition = reduceMotion ? { duration: 0 } : { type: "spring" as const, bounce: 0.15, duration: 0.45 };

  return (
    <div className="siteShell">
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={toggleMobileMenu} onSubscribe={() => setSubscribeOpen(true)} />
      <motion.main className="mainContent" id="main-content" animate={{ x: lightboxOpen ? 292 : 0 }} transition={feedTransition} inert={lightboxOpen ? true : undefined}>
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
            {filtered.map((item, index) => <GalleryCard key={item.slug} item={item} index={index} onOpen={section === "app-store-screenshots" ? openLightbox : undefined} />)}
          </AnimatePresence>
        </motion.section>
        <AnimatePresence>
          {filtered.length === 0 && <motion.div className="emptyState" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>No posts in this category yet.</motion.div>}
        </AnimatePresence>
      </motion.main>
      {desktopLightbox && <GalleryLightbox index={lightboxIndex} items={filtered} setIndex={setLightboxIndex} videoHandoff={videoHandoff} onAfterClose={restoreFeedVideos} />}
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </div>
  );
}
