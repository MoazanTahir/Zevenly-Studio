"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ZevenlyLogo } from "@/components/brand/ZevenlyLogo";

export function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    if (selector === "#main" || selector === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="footer-3d-stage" id="footer-stage">
      <footer className="site-footer" id="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <ZevenlyLogo inverted size={24} />
                <span>{siteConfig.name}</span>
              </div>
              <p className="footer-tagline">{siteConfig.description}</p>

              <div
                style={{
                  display: "grid",
                  gap: "6px",
                  marginBottom: "18px",
                  fontSize: "13.5px",
                }}
              >
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  style={{ color: "#FAF7F0", textDecoration: "underline" }}
                >
                  {siteConfig.contactEmail}
                </a>
                <a
                  href={`tel:${siteConfig.displayPhone.replace(/\s+/g, "")}`}
                  style={{ color: "#B5B1A7" }}
                >
                  {siteConfig.displayPhone}
                </a>
              </div>

              <a
                className="footer-wa-link"
                href={siteConfig.getWhatsAppUrl(
                  "Hi Zevenly Studio! I'd like to discuss a software or AI project."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Chat on WhatsApp</span>
                <span>↗</span>
              </a>
            </div>

            <div className="footer-col">
              <h5>Explore</h5>
              <div className="footer-links">
                <a href="#outcomes" onClick={(e) => scrollTo(e, "#outcomes")}>
                  Problems
                </a>
                <a href="#journey" onClick={(e) => scrollTo(e, "#journey")}>
                  Approach
                </a>
                <a href="#beyond" onClick={(e) => scrollTo(e, "#beyond")}>
                  Beyond Limits
                </a>
                <a href="#metrics" onClick={(e) => scrollTo(e, "#metrics")}>
                  Metrics
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h5>Start</h5>
              <div className="footer-links">
                <a
                  href="#starting-point"
                  onClick={(e) => scrollTo(e, "#starting-point")}
                >
                  Starting Points
                </a>
                <a href="#contact" onClick={(e) => scrollTo(e, "#contact")}>
                  Send an Inquiry
                </a>
                <a href={`mailto:${siteConfig.contactEmail}`}>Email Direct</a>
              </div>
            </div>

            <div className="footer-col">
              <h5>Legal</h5>
              <div className="footer-links">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Service</Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </span>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}