"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { browseNav, resourceNav, type SectionSlug } from "@/app/data";
import { TransitionLink } from "./route-motion";

type SidebarProps = {
  section: SectionSlug;
  mobileOpen: boolean;
  onMobileToggle: () => void;
  onSubscribe: () => void;
};

function RecentLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M0 0.38C0 0.17 0.17 0 0.38 0H22c5.52 0 10 4.48 10 10s-4.48 10-10 10H0V0.38Z" fill="currentColor" />
      <rect y="20" width="32" height="12" fill="currentColor" />
    </svg>
  );
}

function NavGroup({ label, links, section, close }: { label: string; links: typeof browseNav; section: SectionSlug; close: () => void }) {
  return (
    <div className="navGroup">
      <p>{label}</p>
      {links.map((item) => (
        <TransitionLink key={item.slug} href={item.href} className={item.slug === section ? "active" : ""} onClick={close}>
          <span>{item.label}</span>
          {item.slug === section && <motion.i layoutId="active-nav-dot" transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }} />}
        </TransitionLink>
      ))}
    </div>
  );
}

export function Sidebar({ section, mobileOpen, onMobileToggle, onSubscribe }: SidebarProps) {
  return (
    <>
      <header className="mobileBar">
        <TransitionLink className="recentLogo" href="/" aria-label="Recent home"><RecentLogo /></TransitionLink>
        <button className="mobileMenuButton" onClick={onMobileToggle} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <aside className={`sidebar ${mobileOpen ? "sidebarOpen" : ""}`}>
        <div className="sidebarTop">
          <div className="sidebarIdentity">
            <TransitionLink className="recentLogo desktopLogo" href="/" aria-label="Recent home"><RecentLogo /></TransitionLink>
            <button className="loginButton" onClick={onSubscribe}>Log in</button>
          </div>
          <nav className="primaryNav" aria-label="Primary navigation">
            <NavGroup label="Browse" links={browseNav} section={section} close={onMobileToggle} />
            <NavGroup label="Resources" links={resourceNav} section={section} close={onMobileToggle} />
          </nav>
        </div>

        <div className="sidebarBottom">
          <p className="dailyCopy">A daily curation of the best design on the Internet.</p>
          <button className="signupButton" onClick={onSubscribe}>Sign up</button>
          <div className="memberRow" aria-label="Recent members">
            <div className="memberFaces">
              {[1, 2, 3, 4, 5].map((member) => <Image key={member} src={`/recent/members/member-${member}.webp`} width={22} height={22} alt="" />)}
            </div>
            <span>Join 18,000+ members</span>
          </div>
          <p className="copyright">© 2026 Recent</p>
          <div className="sidebarLinks">
            <a href="mailto:hello@recent.design?subject=Sponsor%20Recent">Sponsor</a>
            <TransitionLink href="/info">Info</TransitionLink>
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {mobileOpen && <motion.button className="backdrop" onClick={onMobileToggle} aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}
      </AnimatePresence>
    </>
  );
}
