"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ZevenlyLogo } from "@/components/brand/ZevenlyLogo";
import { SERVICE_DIRECTORY, siteConfig } from "@/config/site";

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
  const [capabilitiesOpen, setCapabilitiesOpen] = useState(false);
  const [mobileCapsOpen, setMobileCapsOpen] = useState(false);

  const linksRef = useRef<HTMLDivElement>(null);
  const activeBlobRef = useRef<HTMLSpanElement>(null);
  const hoverBlobRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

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

  const handleLinkHover = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const blob = hoverBlobRef.current;
    if (blob) {
      const el = e.currentTarget;
      blob.style.opacity = "1";
      blob.style.width = `${el.offsetWidth}px`;
      blob.style.transform = `translateX(${el.offsetLeft}px)`;
    }

    setCapabilitiesOpen(href === "#capabilities");
  };

  const handleLinksLeave = () => {
    if (hoverBlobRef.current) hoverBlobRef.current.style.opacity = "0";
  };

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setCapabilitiesOpen(false);
    if (href === "#hero") {
      setActiveHref("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setActiveHref(href);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const totalCapabilities = SERVICE_DIRECTORY.reduce(
    (sum, g) => sum + g.items.length,
    0
  );

  return (
    <header
      className={`site-header ${visible ? "show" : ""}`}
      onMouseLeave={() => setCapabilitiesOpen(false)}
    >
      <style>{`
        .zv-water-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 7px 10px;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 500;
          text-decoration: none;
          color: #18181b;
          transition: background-color 0.18s ease, color 0.18s ease, padding-left 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .zv-water-link:hover {
          background: rgba(217, 84, 30, 0.12);
          color: #D9541E;
          padding-left: 14px;
        }
        .zv-water-link .zv-arrow {
          color: #D9541E;
          font-weight: 600;
          transition: transform 0.2s ease;
        }
        .zv-water-link:hover .zv-arrow {
          transform: translate(2px, -2px);
        }

        /* Water-Rise Orange Hover on "View on page" */
        .zv-view-page-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #111111;
          text-decoration: none;
          padding: 7px 15px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(17, 17, 17, 0.15);
          overflow: hidden;
          isolation: isolate;
          transition: color 0.32s ease, border-color 0.32s ease;
        }
        .zv-view-page-btn::before {
          content: "";
          position: absolute;
          left: -10%;
          bottom: -120%;
          width: 120%;
          height: 125%;
          background: #D9541E;
          border-radius: 42% 46% 0 0;
          z-index: -1;
          transition:
            bottom 0.44s cubic-bezier(0.22, 1, 0.36, 1),
            border-radius 0.44s ease;
        }
        .zv-view-page-btn:hover {
          color: #ffffff;
          border-color: #D9541E;
        }
        .zv-view-page-btn:hover::before {
          bottom: 0%;
          border-radius: 0;
        }

        .zv-mega-responsive-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px 26px;
        }
        @media (max-width: 1024px) {
          .zv-mega-responsive-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>

      <nav className="nav-pill" aria-label="Primary navigation">
        <a
          className="nav-brand"
          href="#hero"
          onMouseEnter={() => setCapabilitiesOpen(false)}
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
              onMouseEnter={(e) => handleLinkHover(e, item.href)}
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          className="nav-cta"
          href="#contact"
          onMouseEnter={() => setCapabilitiesOpen(false)}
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

      {/* Water-Like Light Liquid Glass Mega Popover (Responsive) */}
      <div
        role="region"
        aria-label="Zevenly Capabilities Directory"
        style={{
          position: "fixed",
          top: "76px",
          left: "50%",
          width: "min(1120px, calc(100vw - 28px))",
          maxHeight: "calc(100vh - 96px)",
          overflowY: "auto",
          zIndex: 120,
          borderRadius: "24px",
          padding: "22px 26px",
          background:
            "linear-gradient(145deg, rgba(255, 253, 249, 0.82) 0%, rgba(247, 242, 234, 0.72) 100%)",
          backdropFilter: "blur(30px) saturate(190%) brightness(1.03)",
          WebkitBackdropFilter: "blur(30px) saturate(190%) brightness(1.03)",
          border: "1px solid rgba(255, 255, 255, 0.88)",
          boxShadow:
            "0 24px 60px -12px rgba(17, 17, 17, 0.16), 0 4px 16px rgba(217, 84, 30, 0.06), inset 0 1.5px 1px rgba(255, 255, 255, 0.95)",
          color: "#111111",
          opacity: capabilitiesOpen ? 1 : 0,
          visibility: capabilitiesOpen ? "visible" : "hidden",
          pointerEvents: capabilitiesOpen ? "auto" : "none",
          transform: capabilitiesOpen
            ? "translate3d(-50%, 0px, 0) scale(1)"
            : "translate3d(-50%, 10px, 0) scale(0.985)",
          transition:
            "opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.26s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.22s linear",
        }}
      >
        {/* Invisible hover bridge between nav-pill and popover */}
        <div
          style={{
            position: "absolute",
            top: "-22px",
            left: 0,
            right: 0,
            height: "22px",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            paddingBottom: "14px",
            marginBottom: "18px",
            borderBottom: "1px solid rgba(17, 17, 17, 0.1)",
          }}
        >
          <span
            style={{
              fontSize: "0.73rem",
              fontFamily: "monospace",
              fontWeight: 600,
              letterSpacing: "0.09em",
              color: "#D9541E",
              textTransform: "uppercase",
            }}
          >
            CAPABILITIES DIRECTORY // CLICK ANY SERVICE FOR DIRECT WHATSAPP
          </span>

          <a
            href="#capabilities"
            onClick={(e) => scrollTo(e, "#capabilities")}
            className="zv-view-page-btn"
          >
            <span>View on page</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="zv-mega-responsive-grid">
          {SERVICE_DIRECTORY.map((group) => (
            <div key={group.category}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: "8px",
                  marginBottom: "6px",
                  borderBottom: "1px solid rgba(17, 17, 17, 0.12)",
                }}
              >
                <span
                  style={{
                    fontSize: "0.94rem",
                    fontWeight: 700,
                    color: "#111111",
                  }}
                >
                  {group.category}
                </span>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontFamily: "monospace",
                    fontWeight: 600,
                    color: "#D9541E",
                  }}
                >
                  {group.code}
                </span>
              </div>

              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {group.items.map((item) => (
                  <li key={item}>
                    <a
                      href={siteConfig.getWhatsAppUrl(
                        `Hi Zevenly Studio! I came from your website and I'm interested in "${item}" (${group.category}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="zv-water-link"
                      onClick={() => setCapabilitiesOpen(false)}
                    >
                      <span>{item}</span>
                      <span className="zv-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Navigation (Responsive Accordion per Pillar) */}
      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-nav-inner">
          {NAV_ITEMS.map((item) =>
            item.href === "#capabilities" ? (
              <div key={item.href}>
                <button
                  type="button"
                  onClick={() => setMobileCapsOpen((prev) => !prev)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "transparent",
                    border: "none",
                    padding: "10px 0",
                    color: "inherit",
                    font: "inherit",
                    cursor: "pointer",
                  }}
                >
                  <span>Capabilities ({totalCapabilities})</span>
                  <span style={{ color: "#D9541E", fontWeight: 700 }}>
                    {mobileCapsOpen ? "−" : "+"}
                  </span>
                </button>
                {mobileCapsOpen && (
                  <div
                    style={{
                      paddingLeft: "10px",
                      paddingBottom: "10px",
                      maxHeight: "48vh",
                      overflowY: "auto",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {SERVICE_DIRECTORY.map((group) => (
                      <div key={group.category}>
                        <div
                          style={{
                            fontSize: "0.72rem",
                            fontFamily: "monospace",
                            color: "#D9541E",
                            textTransform: "uppercase",
                            marginBottom: "4px",
                          }}
                        >
                          {group.code} · {group.category}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "4px",
                            paddingLeft: "8px",
                          }}
                        >
                          {group.items.map((cap) => (
                            <a
                              key={cap}
                              href={siteConfig.getWhatsAppUrl(
                                `Hi Zevenly Studio! I came from your website and I'm interested in "${cap}" (${group.category}).`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setMobileOpen(false)}
                              style={{ fontSize: "0.85rem", opacity: 0.9 }}
                            >
                              {cap} ↗
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className={activeHref === item.href ? "is-active" : ""}
                onClick={(e) => scrollTo(e, item.href)}
              >
                {item.label}
              </a>
            )
          )}
          <a href="#contact" onClick={(e) => scrollTo(e, "#contact")}>
            Start a project →
          </a>
        </div>
      </div>
    </header>
  );
}