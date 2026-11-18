"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { ServiceItem, siteConfig, ZEVENLY_SERVICES } from "@/config/site";

export function MarqueeSection() {
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);

  const rowOne = ZEVENLY_SERVICES.slice(0, 5);
  const rowTwo = ZEVENLY_SERVICES.slice(5);

  const handleServiceClick = (service: ServiceItem) => {
    const url = siteConfig.getWhatsAppUrl(service.whatsappPrompt);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const renderGroup = (items: ServiceItem[], prefix: string) => (
    <div className="marquee-group">
      {items.map((service) => (
        <div
          key={`${prefix}-${service.id}`}
          className="module-slot"
          onMouseEnter={() => setHoveredService(service)}
          onMouseLeave={() => setHoveredService(null)}
        >
          <button
            type="button"
            className={`module-card ${service.dark ? "dark" : ""}`}
            style={{ textAlign: "left", cursor: "pointer" }}
            onClick={() => handleServiceClick(service)}
            aria-label={`${service.title} — Click to discuss on WhatsApp`}
          >
            <div className="module-top">
              <span>{service.code}</span>
              <span className="module-pill">{service.tag}</span>
            </div>
            <h4>{service.title}</h4>
            <div className="module-meta">
              <span>{service.metaLeft}</span>
              <span style={{ marginLeft: "auto", fontWeight: 600 }}>
                {service.metaRight}
              </span>
            </div>
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <section className="marquee-section" aria-label="Systems and Services">
      {/* Dynamic Island Notification on Hover */}
      <div
        role="status"
        aria-live="polite"
        style={{
          position: "fixed",
          top: "84px",
          left: "50%",
          transform: hoveredService
            ? "translate3d(-50%, 0, 0) scale(1)"
            : "translate3d(-50%, -18px, 0) scale(0.92)",
          opacity: hoveredService ? 1 : 0,
          pointerEvents: "none",
          zIndex: 90,
          width: "min(92vw, 530px)",
          background: "rgba(17, 17, 17, 0.94)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          color: "#FAF7F0",
          borderRadius: "28px",
          padding: "14px 20px",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 20px 45px rgba(0, 0, 0, 0.28)",
          transition:
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",
        }}
      >
        {hoveredService && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <span
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "999px",
                background: "#D9541E",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginTop: "2px",
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                  marginBottom: "3px",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#FFFFFF" }}>
                  {hoveredService.title}
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: "#FDBA74",
                    whiteSpace: "nowrap",
                  }}
                >
                  Click to open WhatsApp ↗
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.83rem",
                  lineHeight: 1.45,
                  color: "rgba(250, 247, 240, 0.85)",
                }}
              >
                {hoveredService.summary}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Original Heading */}
      <div className="wrap marquee-heading" data-reveal>
        <p className="eyebrow">Capabilities · Hover to preview · Click to chat</p>
        <h2>
          Systems engineered to <span className="rust">remove friction.</span>
        </h2>
      </div>

      {/* Original Dual-Row Marquee Cards */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {renderGroup(rowOne, "r1-a")}
          {renderGroup(rowOne, "r1-b")}
        </div>

        <div className="marquee-track reverse">
          {renderGroup(rowTwo, "r2-a")}
          {renderGroup(rowTwo, "r2-b")}
        </div>
      </div>
    </section>
  );
}