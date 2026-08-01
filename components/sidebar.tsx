"use client";

import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
        <motion.button className="iconButton" onClick={onMobileToggle} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} whileTap={{ scale: 0.9 }}>
          <AnimatePresence mode="wait" initial={false}>{mobileOpen ? <motion.span key="close" initial={{ opacity: 0, rotate: -35 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 35 }}><X size={20} /></motion.span> : <motion.span key="menu" initial={{ opacity: 0, rotate: 35 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -35 }}><Menu size={20} /></motion.span>}</AnimatePresence>
        </motion.button>
      </header>
      <motion.aside className={`sidebar ${mobileOpen ? "sidebarOpen" : ""}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.38 }}>
        <div>
          <Link className="recentMark desktopMark" href="/" aria-label="Recent home"><span /></Link>
          <nav className="primaryNav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.slug} href={item.href} className={item.slug === section ? "active" : ""} onClick={onMobileToggle}>
                {item.label}
                {item.slug === section && <motion.i layoutId="active-nav-dot" aria-hidden="true" transition={{ type: "spring", stiffness: 520, damping: 38 }} />}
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
      </motion.aside>
      <AnimatePresence>{mobileOpen && <motion.button className="backdrop" onClick={onMobileToggle} aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} />}</AnimatePresence>
    </>
  );
}
