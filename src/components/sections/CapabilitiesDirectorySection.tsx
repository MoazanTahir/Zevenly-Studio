"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICE_DIRECTORY, siteConfig } from "@/config/site";

type SplitDirection = "lr" | "rl" | "tb" | "bt";

const CARD_DIRECTIONS: SplitDirection[] = [
  "lr", // 1: Left Orange, Right Black
  "rl", // 2: Right Orange, Left Black
  "tb", // 3: Top Orange, Bottom Black
  "bt", // 4: Bottom Orange, Top Black
  "lr", // 5: Left Orange, Right Black
  "rl", // 6: Right Orange, Left Black
];

export function CapabilitiesDirectorySection() {
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalCapabilities = SERVICE_DIRECTORY.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  function handleToggle() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

    if (phase === "closed" || phase === "closing") {
      setPhase("open");
    } else {
      // Trigger reverse cascade (6th -> 1st) before unmounting
      setPhase("closing");
      closeTimerRef.current = setTimeout(() => {
        setPhase("closed");
      }, 480);
    }
  }

  const isExpanded = phase === "open";

  return (
    <section
      className="wrap section"
      id="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <style>{`
        /* Trigger Bar */
        .zv-cap-trigger {
          width: 100%;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 24px 28px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.68);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(17, 17, 17, 0.14);
          cursor: pointer;
          text-align: left;
          color: #111111;
          transition:
            transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.25s ease;
        }
        .zv-cap-trigger:hover {
          transform: translateY(-2px);
          border-color: #D9541E;
        }

        /* Liquid Water-Rise Pill Button */
        .zv-water-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 22px;
          border-radius: 999px;
          border: 1px solid #111111;
          background: #111111;
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 600;
          overflow: hidden;
          isolation: isolate;
          transition: border-color 0.3s ease;
        }
        .zv-water-btn::before {
          content: "";
          position: absolute;
          left: -10%;
          bottom: -115%;
          width: 120%;
          height: 120%;
          background: #D9541E;
          border-radius: 42% 45% 0 0;
          z-index: -1;
          transition:
            bottom 0.48s cubic-bezier(0.22, 1, 0.36, 1),
            border-radius 0.48s ease;
        }
        .zv-cap-trigger:hover .zv-water-btn,
        .zv-cap-trigger[aria-expanded="true"] .zv-water-btn {
          border-color: #D9541E;
        }
        .zv-cap-trigger:hover .zv-water-btn::before,
        .zv-cap-trigger[aria-expanded="true"] .zv-water-btn::before {
          bottom: 0%;
          border-radius: 0;
        }

        /* 6 Cards Grid */
        .zv-cap-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          padding-top: 26px;
        }
        @media (max-width: 960px) {
          .zv-cap-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 620px) {
          .zv-cap-grid { grid-template-columns: 1fr; }
        }

        /* Cascade Open & Reverse Cascade Close Animations */
        @keyframes zvCascadeOpen {
          0% {
            opacity: 0;
            transform: translateY(22px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes zvCascadeClose {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(18px) scale(0.96);
          }
        }

        /* Individual Solid 50/50 Split Card (Zero Glow, Zero Gradient) */
        .zv-split-card {
          position: relative;
          border-radius: 20px;
          padding: 24px;
          background: #faf7f2;
          border: 1px solid rgba(17, 17, 17, 0.14);
          color: #111111;
          overflow: hidden;
          isolation: isolate;
          transition:
            transform 0.36s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.3s ease,
            color 0.28s ease;
        }
        .zv-split-card.is-entering {
          animation: zvCascadeOpen 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .zv-split-card.is-leaving {
          animation: zvCascadeClose 0.26s cubic-bezier(0.4, 0, 1, 1) both;
        }

        .zv-split-card:hover {
          transform: scale(1.024);
          border-color: #111111;
          color: #ffffff;
        }

        /* Two Solid Water-Fill Halves (::before = Orange #D9541E, ::after = Black #111111) */
        .zv-split-card::before,
        .zv-split-card::after {
          content: "";
          position: absolute;
          z-index: -1;
          transition: transform 0.44s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zv-split-card::before {
          background: #D9541E;
        }
        .zv-split-card::after {
          background: #111111;
        }

        /* 1 & 5: Left Orange, Right Black */
        .zv-split-card[data-split="lr"]::before {
          top: 0; left: 0; width: 50.5%; height: 100%;
          transform: translateY(102%);
        }
        .zv-split-card[data-split="lr"]::after {
          top: 0; right: 0; width: 50.5%; height: 100%;
          transform: translateY(-102%);
        }
        .zv-split-card[data-split="lr"]:hover::before,
        .zv-split-card[data-split="lr"]:hover::after {
          transform: translateY(0%);
        }

        /* 2 & 6: Right Orange, Left Black */
        .zv-split-card[data-split="rl"]::before {
          top: 0; right: 0; width: 50.5%; height: 100%;
          transform: translateY(102%);
        }
        .zv-split-card[data-split="rl"]::after {
          top: 0; left: 0; width: 50.5%; height: 100%;
          transform: translateY(-102%);
        }
        .zv-split-card[data-split="rl"]:hover::before,
        .zv-split-card[data-split="rl"]:hover::after {
          transform: translateY(0%);
        }

        /* 3: Top Orange, Bottom Black */
        .zv-split-card[data-split="tb"]::before {
          top: 0; left: 0; width: 100%; height: 50.5%;
          transform: translateX(-102%);
        }
        .zv-split-card[data-split="tb"]::after {
          bottom: 0; left: 0; width: 100%; height: 50.5%;
          transform: translateX(102%);
        }
        .zv-split-card[data-split="tb"]:hover::before,
        .zv-split-card[data-split="tb"]:hover::after {
          transform: translateX(0%);
        }

        /* 4: Bottom Orange, Top Black */
        .zv-split-card[data-split="bt"]::before {
          bottom: 0; left: 0; width: 100%; height: 50.5%;
          transform: translateX(102%);
        }
        .zv-split-card[data-split="bt"]::after {
          top: 0; left: 0; width: 100%; height: 50.5%;
          transform: translateX(-102%);
        }
        .zv-split-card[data-split="bt"]:hover::before,
        .zv-split-card[data-split="bt"]:hover::after {
          transform: translateX(0%);
        }

        /* Heading Smooth Left -> Center -> Left Linear Glide */
        .zv-card-head {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding-bottom: 14px;
          margin-bottom: 6px;
          border-bottom: 1px solid rgba(17, 17, 17, 0.14);
          transition: border-color 0.28s ease;
        }
        .zv-split-card:hover .zv-card-head {
          border-bottom-color: rgba(255, 255, 255, 0.28);
        }
        .zv-card-title {
          display: inline-block;
          margin: 0;
          font-size: 1.08rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .zv-card-head-track {
          width: 100%;
          display: flex;
          justify-content: flex-start;
        }
        .zv-card-title-slider {
          width: 100%;
          text-align: left;
          transition: transform 0.32s linear;
        }
        .zv-split-card:hover .zv-card-title-slider {
          transform: translateX(18%);
        }
        .zv-card-code {
          position: absolute;
          right: 0;
          font-size: 0.72rem;
          font-family: monospace;
          font-weight: 700;
          color: #D9541E;
          transition: opacity 0.25s linear, color 0.25s linear;
        }
        .zv-split-card:hover .zv-card-code {
          opacity: 0;
        }

        /* Service Links inside Split Card */
        .zv-split-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 6px;
          border-bottom: 1px solid rgba(17, 17, 17, 0.08);
          text-decoration: none;
          font-size: 0.93rem;
          font-weight: 500;
          color: inherit;
          transition:
            padding-left 0.22s linear,
            border-color 0.25s ease,
            opacity 0.2s ease;
        }
        .zv-split-card:hover .zv-split-link {
          border-bottom-color: rgba(255, 255, 255, 0.22);
        }
        .zv-split-link:hover {
          padding-left: 12px;
        }
        .zv-split-arrow {
          color: #D9541E;
          font-weight: 700;
          transition: color 0.25s ease, transform 0.22s linear;
        }
        .zv-split-card:hover .zv-split-arrow {
          color: #ffffff;
        }
        .zv-split-link:hover .zv-split-arrow {
          transform: translate(3px, -3px);
        }
      `}</style>

      {/* Centered Large Particle Swarm Slot (Above "Full Engineering Matrix") */}
      <div
        className="swarm-slot"
        id="capabilities-particle-slot"
        data-word="capabilities."
        aria-hidden="true"
        style={{
          width: "100%",
          maxWidth: "820px",
          height: "clamp(160px, 18vw, 220px)",
          margin: "0 auto 24px auto",
        }}
      />

      {/* Section Heading */}
      <div style={{ marginBottom: "28px" }}>
        <p className="eyebrow">Full Engineering Matrix</p>
        <h2 id="capabilities-heading">
          Every layer we{" "}
          <em>
            <span className="ink-underline">ship.</span>
          </em>
        </h2>
        <p className="intro" style={{ maxWidth: "560px" }}>
          Explore every technical layer across mobile, custom software, web,
          and AI—select any specialty to initiate direct WhatsApp scoping.
        </p>
      </div>

      {/* Liquid Water-Rise Dropdown Trigger */}
      <button
        type="button"
        className="zv-cap-trigger"
        aria-expanded={isExpanded}
        onClick={handleToggle}
      >
        <div>
          <div
            style={{
              fontSize: "0.74rem",
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: "#D9541E",
              marginBottom: "4px",
            }}
          >
            06 PILLARS // {totalCapabilities} SPECIALIZED CAPABILITIES
          </div>
          <div
            style={{
              fontSize: "1.12rem",
              fontWeight: 600,
              letterSpacing: "-0.015em",
            }}
          >
            {isExpanded
              ? "Click any capability below to open direct WhatsApp scoping"
              : "Browse the complete service directory & direct WhatsApp scoping"}
          </div>
        </div>

        <span className="zv-water-btn">
          <span>{isExpanded ? "Hide Directory" : "Explore All Services"}</span>
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            ↓
          </span>
        </span>
      </button>

      {/* Cascade Open (1 -> 6) & Reverse Cascade Close (6 -> 1) Grid */}
      {phase !== "closed" && (
        <div className="zv-cap-grid">
          {SERVICE_DIRECTORY.map((group, idx) => {
            const total = SERVICE_DIRECTORY.length;
            const delayMs =
              phase === "open"
                ? idx * 55
                : (total - 1 - idx) * 45;

            return (
              <div
                key={group.category}
                data-split={CARD_DIRECTIONS[idx % CARD_DIRECTIONS.length]}
                className={`zv-split-card ${
                  phase === "open" ? "is-entering" : "is-leaving"
                }`}
                style={{ animationDelay: `${delayMs}ms` }}
              >
                <div className="zv-card-head">
                  <div className="zv-card-head-track">
                    <div className="zv-card-title-slider">
                      <h3 className="zv-card-title">{group.category}</h3>
                    </div>
                  </div>
                  <span className="zv-card-code">// {group.code}</span>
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
                        className="zv-split-link"
                      >
                        <span>{item}</span>
                        <span className="zv-split-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}