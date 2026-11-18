"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ZevenlyLogo } from "@/components/brand/ZevenlyLogo";

const NAV_ITEMS = [
  { label: "Problems", href: "#outcomes" },
  { label: "Approach", href: "#journey" },
  { label: "Beyond Limits", href: "#beyond" },
  { label: "Metrics", href: "#metrics" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Starting Points", href: "#starting-point" },
];

export function Header() {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const linksRef = useRef<HTMLDivElement>(null);
  const activeBlobRef = useRef<HTMLSpanElement>(null);
  const hoverBlobRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  // Real-time Scroll-Spy: Automatically moves glassy blob to the visible section
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));

    const handleScrollSpy = () => {
      const triggerY = window.innerHeight * 0.36;
      let currentActive = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY * 0.4) {
          currentActive = `#${id}`;
        }
      }

      // If scrolled near very top (Hero), hide active pill cleanly
      if (window.scrollY < 260) {
        currentActive = "";
      }

      setActiveHref((prev) => (prev !== currentActive ? currentActive : prev));
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", handleScrollSpy);
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("resize", handleScrollSpy);
    };
  }, []);

  // Position the glassy active pill whenever activeHref or viewport changes
  useEffect(() => {
    const updateActiveBlob = () => {
      const container = linksRef.current;
      const blob = activeBlobRef.current;
      if (!container || !blob) return;

      if (!activeHref) {
        blob.style.opacity = "0";
        return;
      }

      const activeEl = container.querySelector<HTMLAnchorElement>(
        `a[href="${activeHref}"]`
      );
      if (!activeEl) {
        blob.style.opacity = "0";
        return;
      }

      blob.style.opacity = "1";
      blob.style.width = `${activeEl.offsetWidth}px`;
      blob.style.transform = `translateX(${activeEl.offsetLeft}px)`;
    };

    updateActiveBlob();
    window.addEventListener("resize", updateActiveBlob);
    return () => window.removeEventListener("resize", updateActiveBlob);
  }, [activeHref]);

  const handleLinkHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const blob = hoverBlobRef.current;
    if (!blob) return;
    const el = e.currentTarget;
    blob.style.opacity = "1";
    blob.style.width = `${el.offsetWidth}px`;
    blob.style.transform = `translateX(${el.offsetLeft}px)`;
  };

  const handleLinksLeave = () => {
    if (hoverBlobRef.current) hoverBlobRef.current.style.opacity = "0";
  };

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (href === "#hero") {
      setActiveHref("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setActiveHref(href);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`site-header ${visible ? "show" : ""}`}>
      <nav className="nav-pill" aria-label="Primary navigation">
        <a
          className="nav-brand"
          href="#hero"
          onClick={(e) => scrollTo(e, "#hero")}
        >
          <ZevenlyLogo size={22} />
          <span>Zevenly</span>
        </a>

        <div
          className="nav-links"
          ref={linksRef}
          onMouseLeave={handleLinksLeave}
        >
          <span className="nav-active-blob" ref={activeBlobRef} />
          <span className="nav-hover-blob" ref={hoverBlobRef} />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeHref === item.href ? "is-active" : ""}
              onMouseEnter={handleLinkHover}
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          className="nav-cta"
          href="#contact"
          onClick={(e) => scrollTo(e, "#contact")}
        >
          Start a project
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-nav-inner">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeHref === item.href ? "is-active" : ""}
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={(e) => scrollTo(e, "#contact")}>
            Start a project →
          </a>
        </div>
      </div>
    </header>
  );
}