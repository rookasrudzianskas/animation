"use client";

import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { navItems, type SectionSlug } from "@/app/data";

type SidebarProps = {
  section: SectionSlug;
  mobileOpen: boolean;
  onMobileToggle: () => void;
  onSubscribe: () => void;
};

export function Sidebar({ section, mobileOpen, onMobileToggle, onSubscribe }: SidebarProps) {
  return (
    <>
      <header className="mobileBar">
        <Link className="recentMark" href="/" aria-label="Recent home"><span /></Link>
        <button className="iconButton" onClick={onMobileToggle} aria-label="Toggle navigation">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      <aside className={`sidebar ${mobileOpen ? "sidebarOpen" : ""}`}>
        <div>
          <Link className="recentMark desktopMark" href="/" aria-label="Recent home"><span /></Link>
          <nav className="primaryNav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.slug} href={item.href} className={item.slug === section ? "active" : ""} onClick={onMobileToggle}>
                {item.label}
                {item.slug === section && <i aria-hidden="true" />}
                {item.new && <em>new</em>}
              </Link>
            ))}
          </nav>
        </div>

        <div className="sidebarBottom">
          <a className="sponsor" href="https://www.framer.com/" target="_blank" rel="noreferrer">
            <span className="sponsorLogo">F</span>
            <span><strong>Framer</strong><small>Website & App Builders</small></span>
          </a>
          <p>AI website builder for professional sites fast and free</p>
          <a className="offer" href="https://www.framer.com/" target="_blank" rel="noreferrer">3 months free <ArrowRight size={13} /></a>
          <div className="sideRule" />
          <button className="subscribeCopy" onClick={onSubscribe}>Subscribe to a weekly email digest<br />joining 111 people today.</button>
          <small className="copyright">© 2026 Recent</small>
        </div>
      </aside>
      {mobileOpen && <button className="backdrop" onClick={onMobileToggle} aria-label="Close navigation" />}
    </>
  );
}
