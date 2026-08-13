"use client";

import Image from "next/image";
import { Bookmark, ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { detailMediaForItem, type GalleryItem } from "@/app/data";

const LIGHTBOX_SPRING = { type: "spring" as const, bounce: 0.15, duration: 0.45 };
const INSTANT_TRANSITION = { duration: 0 };

export type MediaHandoff = {
  itemId: string;
  currentTime: number;
  sourceRect: { x: number; y: number; width: number; height: number };
};

type GalleryLightboxProps = {
  index: number | null;
  items: GalleryItem[];
  setIndex: Dispatch<SetStateAction<number | null>>;
  videoHandoff: MediaHandoff | null;
  onAfterClose: () => void;
};

export function GalleryLightbox({ index, items, setIndex, videoHandoff, onAfterClose }: GalleryLightboxProps) {
  const item = index === null ? null : items[index] ?? null;
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? INSTANT_TRANSITION : LIGHTBOX_SPRING;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeVideoHandoff, setActiveVideoHandoff] = useState(videoHandoff);

  const syncSourceVideo = useCallback((currentItem: GalleryItem) => {
    const targetVideo = document.querySelector<HTMLVideoElement>(".lightboxFrame video");
    const sourceVideo = document.querySelector<HTMLVideoElement>(`[data-gallery-item="${currentItem.id}"] video`);
    if (targetVideo && sourceVideo) {
      targetVideo.pause();
      sourceVideo.currentTime = targetVideo.currentTime;
    }
  }, []);

  const close = useCallback(() => {
    if (!item) return;
    syncSourceVideo(item);
    if (window.history.state?.recentLightbox) window.history.back();
    else setIndex(null);
  }, [item, setIndex, syncSourceVideo]);

  const move = useCallback((direction: -1 | 1) => {
    if (index === null) return;
    const nextIndex = index + direction;
    const nextItem = items[nextIndex];
    if (!nextItem) return;
    if (item) syncSourceVideo(item);
    const nextSource = document.querySelector<HTMLElement>(`[data-gallery-item="${nextItem.id}"]`);
    const nextSourceVideo = nextSource?.querySelector<HTMLVideoElement>("video") ?? null;
    const nextSourceMedia = nextSource?.querySelector<HTMLElement>(".mediaVisual") ?? nextSource;
    if (nextSourceMedia) {
      const sourceRect = nextSourceMedia.getBoundingClientRect();
      setActiveVideoHandoff({
        itemId: nextItem.id,
        currentTime: nextSourceVideo?.currentTime ?? 0,
        sourceRect: { x: sourceRect.x, y: sourceRect.y, width: sourceRect.width, height: sourceRect.height },
      });
      nextSourceVideo?.pause();
    } else {
      setActiveVideoHandoff(null);
    }
    window.history.replaceState({ recentLightbox: true, slug: nextItem.slug }, "", `/i/${nextItem.slug}`);
    document.title = `${nextItem.title} — Recent`;
    setIndex(nextIndex);
  }, [index, item, items, setIndex, syncSourceVideo]);

  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.lightboxOpen = "true";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus({ preventScroll: true }), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      delete document.documentElement.dataset.lightboxOpen;
    };
  }, [close, item, move]);

  return (
    <AnimatePresence initial={false} onExitComplete={onAfterClose}>
      {item && (
        <motion.section
          key="gallery-lightbox"
          className="galleryLightbox"
          aria-label={`${item.title} details`}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div className="lightboxSurface" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition} onPointerDown={close} />

          <motion.aside className="lightboxMeta" initial={{ x: -292 }} animate={{ x: 0 }} exit={{ x: -292 }} transition={transition}>
            <button ref={closeButtonRef} className="lightboxIconButton lightboxClose" onClick={close} aria-label="Close details"><X size={16} /></button>
            <div className="lightboxPostControls" aria-label="Browse posts">
              <button className="lightboxIconButton" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous post"><ChevronLeft size={16} /></button>
              <button className="lightboxIconButton" onClick={() => move(1)} disabled={index === items.length - 1} aria-label="Next post"><ChevronRight size={16} /></button>
            </div>

            <div className="lightboxMetaBody">
              <p className="lightboxEyebrow">App Screenshots</p>
              <div className="lightboxTitleRow"><h2>{item.title}</h2><button className="lightboxIconButton" aria-label={`Save ${item.title}`}><Bookmark size={16} /></button></div>
              <div className="lightboxIdentity">
                {item.icon && <Image src={item.icon} width={20} height={20} alt="" />}
                <strong>{item.title}</strong>
              </div>
              <p className="lightboxDescription">{item.description}</p>
              <p className="lightboxAge">4w ago</p>
              <dl className="lightboxFacts">
                <div><dt>Impressions</dt><dd>12.3K</dd></div>
                <div><dt>Outbound</dt><dd>35</dd></div>
                <div><dt>Source</dt><dd><a href={item.source} target="_blank" rel="noreferrer">App Store <ExternalLink size={10} /></a></dd></div>
                <div><dt>Category</dt><dd>{item.category}</dd></div>
                <div><dt>Style</dt><dd><span>Minimal</span><span>Editorial</span><span>Dark</span></dd></div>
                <div><dt>Color</dt><dd><span>Dark</span><span>Muted</span></dd></div>
              </dl>
            </div>
          </motion.aside>

          <LightboxRail item={item} transition={transition} mediaHandoff={activeVideoHandoff?.itemId === item.id ? activeVideoHandoff : null} onBackgroundPointerDown={close} />
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function LightboxRail({ item, transition, mediaHandoff, onBackgroundPointerDown }: { item: GalleryItem; transition: typeof LIGHTBOX_SPRING | typeof INSTANT_TRANSITION; mediaHandoff: MediaHandoff | null; onBackgroundPointerDown: () => void }) {
  const images = useMemo(() => detailMediaForItem(item), [item]);
  const morph = useMemo(() => {
    if (!mediaHandoff || typeof window === "undefined") return undefined;
    const frameHeight = window.innerHeight - 128;
    const frameWidth = frameHeight * 0.4615;
    const contentInset = Math.max(252, (window.innerWidth - 1680) / 2 + 252);
    const targetX = contentInset + 292 + 64;
    const targetY = 64;
    return {
      x: mediaHandoff.sourceRect.x - targetX,
      y: mediaHandoff.sourceRect.y - targetY,
      scale: mediaHandoff.sourceRect.width / frameWidth,
    };
  }, [mediaHandoff]);

  return (
    <motion.div className="lightboxStage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition}>
      <div className="lightboxRail" data-scroll-lock-scroll="" onPointerDown={(event) => { if (event.target === event.currentTarget) onBackgroundPointerDown(); }}>
        {images.map((src, mediaIndex) => {
          const isFirst = mediaIndex === 0;
          return (
            <motion.figure
              key={`${item.id}-${mediaIndex}`}
              className="lightboxFrame"
              initial={isFirst ? morph : { x: "60vw" }}
              animate={{ x: 0 }}
              exit={isFirst ? morph : { x: "60vw" }}
              transition={isFirst ? transition : { ...transition, delay: Math.min(mediaIndex, 8) * 0.03 }}
            >
              {isFirst && item.video ? (
                <HandoffVideo src={item.video} poster={item.image} startTime={mediaHandoff?.currentTime ?? null} playbackDelay={transition === INSTANT_TRANSITION ? 0 : 450} label={`${item.title} screenshot animation`} />
              ) : src.startsWith("http") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt={`${item.title} screenshot ${mediaIndex + 1}`} loading={mediaIndex < 3 ? "eager" : "lazy"} />
              ) : (
                <Image src={src} alt={`${item.title} screenshot ${mediaIndex + 1}`} fill sizes="(max-width: 1300px) 34vw, 330px" priority={mediaIndex < 3} />
              )}
            </motion.figure>
          );
        })}
      </div>
    </motion.div>
  );
}

function HandoffVideo({ src, poster, startTime, playbackDelay, label }: { src: string; poster: string; startTime: number | null; playbackDelay: number; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let playbackTimer = 0;
    const continuePlayback = () => {
      if (startTime !== null && Number.isFinite(startTime)) video.currentTime = startTime;
      video.pause();
      playbackTimer = window.setTimeout(() => void video.play().catch(() => undefined), playbackDelay);
    };
    if (video.readyState >= 1) continuePlayback();
    else video.addEventListener("loadedmetadata", continuePlayback, { once: true });
    return () => {
      window.clearTimeout(playbackTimer);
      video.removeEventListener("loadedmetadata", continuePlayback);
    };
  }, [playbackDelay, startTime]);

  return <video ref={videoRef} src={src} poster={poster} muted loop playsInline preload="auto" aria-label={label} />;
}
