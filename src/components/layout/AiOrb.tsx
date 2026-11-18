"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AiOrb() {
  const [open, setOpen] = useState(false);
  const orbRef = useRef<HTMLDivElement>(null);
  const whatsappUrl = siteConfig.getWhatsAppUrl(
    "Hi Zevenly Studio! I'd like to discuss a software or AI project."
  );

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (orbRef.current && !orbRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const handleSmoothBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);

    const startY = window.scrollY;
    if (startY <= 0) return;

    const duration = Math.min(1150, Math.max(550, startY * 0.25));
    const startTime = performance.now();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animateScroll = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      window.scrollTo(0, Math.round(startY * (1 - eased)));

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  const handleSmoothContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`ai-orb ${open ? "open" : ""}`}
      ref={orbRef}
      aria-label="Quick actions"
    >
      <div className="ai-orb-menu" role="menu">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            WhatsApp
          </a>
        )}
        <a href="#contact" onClick={handleSmoothContact}>
          Contact form
        </a>
        <a href="#main" onClick={handleSmoothBackToTop}>
          Back to top ↑
        </a>
      </div>
      <button
        type="button"
        className="ai-orb-btn"
        aria-expanded={open}
        aria-label="Quick actions"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Sparkles className="w-5 h-5" />
      </button>
    </div>
  );
}