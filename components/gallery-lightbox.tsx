"use client";

import Image from "next/image";
import { Bookmark, ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { detailMediaForItem, type GalleryItem } from "@/app/data";

const LIGHTBOX_SPRING = { type: "spring" as const, bounce: 0.15, duration: 0.45 };
const INSTANT_TRANSITION = { duration: 0 };

type GalleryLightboxProps = {
  index: number | null;
  items: GalleryItem[];
  setIndex: Dispatch<SetStateAction<number | null>>;
  videoHandoff: { itemId: string; currentTime: number } | null;
};

export function GalleryLightbox({ index, items, setIndex, videoHandoff }: GalleryLightboxProps) {
  const item = index === null ? null : items[index] ?? null;
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? INSTANT_TRANSITION : LIGHTBOX_SPRING;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeVideoHandoff, setActiveVideoHandoff] = useState(videoHandoff);

  const resumeSourceVideo = useCallback((currentItem: GalleryItem) => {
    const targetVideo = document.querySelector<HTMLVideoElement>(".lightboxFrame video");
    const sourceVideo = document.querySelector<HTMLVideoElement>(`[data-gallery-item="${currentItem.id}"] video`);
    if (targetVideo && sourceVideo) sourceVideo.currentTime = targetVideo.currentTime;
    void sourceVideo?.play().catch(() => undefined);
  }, []);

  const close = useCallback(() => {
    if (!item) return;
    resumeSourceVideo(item);
    if (window.history.state?.recentLightbox) window.history.back();
    else setIndex(null);
  }, [item, resumeSourceVideo, setIndex]);

  const move = useCallback((direction: -1 | 1) => {
    if (index === null) return;
    const nextIndex = index + direction;
    const nextItem = items[nextIndex];
    if (!nextItem) return;
    if (item) resumeSourceVideo(item);
    const nextSourceVideo = document.querySelector<HTMLVideoElement>(`[data-gallery-item="${nextItem.id}"] video`);
    if (nextSourceVideo) {
      setActiveVideoHandoff({ itemId: nextItem.id, currentTime: nextSourceVideo.currentTime });
      nextSourceVideo.pause();
    } else {
      setActiveVideoHandoff(null);
    }
    window.history.replaceState({ recentLightbox: true, slug: nextItem.slug }, "", `/i/${nextItem.slug}`);
    document.title = `${nextItem.title} — Recent`;
    setIndex(nextIndex);
  }, [index, item, items, resumeSourceVideo, setIndex]);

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
    <AnimatePresence initial={false}>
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
            <button ref={closeButtonRef} className="lightboxIconButton lightboxClose" onClick={close} aria-label="Close details"><X size={13} /></button>
            <div className="lightboxPostControls" aria-label="Browse posts">
              <button className="lightboxIconButton" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous post"><ChevronLeft size={14} /></button>
              <button className="lightboxIconButton" onClick={() => move(1)} disabled={index === items.length - 1} aria-label="Next post"><ChevronRight size={14} /></button>
            </div>

            <div className="lightboxMetaBody">
              <p className="lightboxEyebrow">App Screenshots</p>
              <div className="lightboxTitleRow"><h2>{item.title}</h2><button className="lightboxIconButton" aria-label={`Save ${item.title}`}><Bookmark size={13} /></button></div>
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

          <LightboxRail item={item} transition={transition} videoStartTime={activeVideoHandoff?.itemId === item.id ? activeVideoHandoff.currentTime : null} onBackgroundPointerDown={close} />
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function LightboxRail({ item, transition, videoStartTime, onBackgroundPointerDown }: { item: GalleryItem; transition: typeof LIGHTBOX_SPRING | typeof INSTANT_TRANSITION; videoStartTime: number | null; onBackgroundPointerDown: () => void }) {
  const images = useMemo(() => detailMediaForItem(item), [item]);

  return (
    <motion.div className="lightboxStage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition}>
      <div className="lightboxRail" data-scroll-lock-scroll="" onPointerDown={(event) => { if (event.target === event.currentTarget) onBackgroundPointerDown(); }}>
        {images.map((src, mediaIndex) => {
          const isFirst = mediaIndex === 0;
          return (
            <motion.figure
              key={`${item.id}-${mediaIndex}`}
              className="lightboxFrame"
              layoutId={isFirst ? `gallery-media-${item.id}` : undefined}
              initial={isFirst ? undefined : { x: "60vw" }}
              animate={{ x: 0 }}
              exit={isFirst ? undefined : { x: "60vw" }}
              transition={isFirst ? transition : { ...transition, delay: Math.min(mediaIndex, 8) * 0.03 }}
            >
              {isFirst && item.video ? (
                <HandoffVideo src={item.video} poster={item.image} startTime={videoStartTime} label={`${item.title} screenshot animation`} />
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

function HandoffVideo({ src, poster, startTime, label }: { src: string; poster: string; startTime: number | null; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const continuePlayback = () => {
      if (startTime !== null && Number.isFinite(startTime)) video.currentTime = startTime;
      void video.play().catch(() => undefined);
    };
    if (video.readyState >= 1) continuePlayback();
    else video.addEventListener("loadedmetadata", continuePlayback, { once: true });
    return () => video.removeEventListener("loadedmetadata", continuePlayback);
  }, [startTime]);

  return <video ref={videoRef} src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-label={label} />;
}
