"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

export function SubscribeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  if (!open) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (email.trim()) setDone(true);
  };

  return (
    <div className="modalLayer" role="presentation" onMouseDown={onClose}>
      <section className="subscribeModal" role="dialog" aria-modal="true" aria-labelledby="subscribe-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modalClose" onClick={onClose} aria-label="Close"><X size={18} /></button>
        {done ? (
          <div className="successState"><span><Check size={22} /></span><h2 id="subscribe-title">You’re on the list.</h2><p>Fresh design finds will land in your inbox every week.</p></div>
        ) : (
          <>
            <p className="eyebrow">Weekly, not noisy</p>
            <h2 id="subscribe-title">The Internet’s best design, in one email.</h2>
            <p>A tightly edited digest of new interfaces, sites, graphics and creative tools.</p>
            <form onSubmit={submit}>
              <label htmlFor="email">Email address</label>
              <div><input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /><button>Subscribe</button></div>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
