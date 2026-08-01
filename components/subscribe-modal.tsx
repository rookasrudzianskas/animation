"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function SubscribeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 180);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, open]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (email.trim()) setDone(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modalLayer" role="presentation" onMouseDown={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
          <motion.section className="subscribeModal" role="dialog" aria-modal="true" aria-labelledby="subscribe-title" onMouseDown={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 22, scale: 0.975 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.985 }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
            <motion.button className="modalClose" onClick={onClose} aria-label="Close" whileHover={{ rotate: 5 }} whileTap={{ scale: 0.9 }}><X size={18} /></motion.button>
            <AnimatePresence mode="wait" initial={false}>
              {done ? (
                <motion.div key="success" className="successState" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <motion.span initial={{ scale: 0.45, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 430, damping: 28 }}><Check size={22} /></motion.span>
                  <h2 id="subscribe-title">You’re on the list.</h2><p>Fresh design finds will land in your inbox every week.</p>
                </motion.div>
              ) : (
                <motion.div key="form" className="modalContent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -5 }}>
                  <p className="eyebrow">Weekly, not noisy</p>
                  <h2 id="subscribe-title">The Internet’s best design, in one email.</h2>
                  <p>A tightly edited digest of new interfaces, sites, graphics and creative tools.</p>
                  <form onSubmit={submit}>
                    <label htmlFor="email">Email address</label>
                    <div><input ref={inputRef} id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /><motion.button whileTap={{ scale: 0.97 }}>Subscribe</motion.button></div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
