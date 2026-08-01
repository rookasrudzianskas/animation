"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import type { GalleryItem, SectionSlug } from "@/app/data";
import { navItems } from "@/app/data";
import { Sidebar } from "./sidebar";
import { SubscribeModal } from "./subscribe-modal";

export function DetailPage({ item, section }: { item: GalleryItem; section: SectionSlug }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const back = navItems.find((nav) => nav.slug === section)?.href ?? "/";
  const images = [item.image, "/gallery/pastel-towers.png", "/gallery/explore-farther.png", "/gallery/productivity-dark.png", "/gallery/verdant-finance.png", item.image];

  return (
    <div className="siteShell detailShell">
      <Sidebar section={section} mobileOpen={mobileOpen} onMobileToggle={() => setMobileOpen((value) => !value)} onSubscribe={() => setSubscribeOpen(true)} />
      <main className="detailMain">
        <header className="detailHeader">
          <Link href={back} className="backLink"><ArrowLeft size={15} /> Back</Link>
          <div><p>{item.category}</p><h1>{item.title}</h1></div>
          <a className="sourceLink" href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">View source <ExternalLink size={14} /></a>
        </header>
        <section className="detailRail" aria-label={`${item.title} screenshots`}>
          {images.map((src, index) => (
            <figure key={`${src}-${index}`}>
              <Image src={src} alt={`${item.title} screenshot ${index + 1}`} fill sizes="36vw" loading={index < 2 ? "eager" : "lazy"} />
              <figcaption>{String(index + 1).padStart(2, "0")} <ArrowUpRight size={13} /></figcaption>
            </figure>
          ))}
        </section>
        <footer className="detailFooter"><p>{item.count} screenshots · Curated for visual reference</p><Link href={back}>Browse more {section === "app-store-screenshots" ? "apps" : "design"}</Link></footer>
      </main>
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </div>
  );
}
