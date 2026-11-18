"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NODES = [
  { tag: "SYS // 01", title: "Autonomous AI Agents", pct: 94, dark: false },
  { tag: "API // 02", title: "Sub-ms Event Routing", pct: 99, dark: true },
  { tag: "DB // 03", title: "Distributed Vector Sync", pct: 88, dark: false },
  { tag: "OPS // 04", title: "Zero-Downtime CI/CD", pct: 100, dark: false },
  { tag: "AI // 05", title: "RAG Knowledge Engines", pct: 92, dark: true },
  { tag: "WEB // 06", title: "Edge-Cached Interfaces", pct: 97, dark: false },
  { tag: "ERP // 07", title: "Custom Workflow Logic", pct: 91, dark: false },
  { tag: "SEC // 08", title: "End-to-End Encryption", pct: 100, dark: true },
  { tag: "CRM // 09", title: "Automated Lead Pipelines", pct: 89, dark: false },
  { tag: "ML // 10", title: "Predictive Load Scaling", pct: 95, dark: false },
  { tag: "SDK // 11", title: "Unified B2B Connectors", pct: 93, dark: true },
  { tag: "QA // 12", title: "Self-Healing Telemetry", pct: 98, dark: false },
];

export function BeyondSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [liftedIndex, setLiftedIndex] = useState<number | null>(null);
  const [liftDir, setLiftDir] = useState<number>(-36);
  const [liftTilt, setLiftTilt] = useState<number>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !planeRef.current || !gridRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        planeRef.current,
        { rotateX: 62, rotateZ: -42, scale: 0.92 },
        {
          rotateX: 40,
          rotateZ: -14,
          scale: 1.28,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        gridRef.current,
        { y: 120 },
        {
          y: -160,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = ["Beyond", "Human", "Limits"];
  let globalCharIdx = 0;

  return (
    <section
      className="beyond"
      id="beyond"
      ref={sectionRef}
      aria-label="Beyond human limits showcase"
    >
      <div className="beyond-sticky">
        <div className="system-stage" aria-hidden="true">
          <div className="iso-plane" ref={planeRef}>
            <div className="iso-grid" ref={gridRef}>
              {NODES.map((n) => (
                <div key={n.tag} className={`iso-card ${n.dark ? "accent" : ""}`}>
                  <div className="iso-tag">{n.tag}</div>
                  <div className="iso-title">{n.title}</div>
                  <div className="iso-bar">
                    <span style={{ width: `${n.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h2 className="beyond-title scared-text-container">
          {words.map((word, wi) => (
            <span key={word}>
              <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                {word.split("").map((ch) => {
                  const idx = globalCharIdx++;
                  const isLifted = liftedIndex === idx;
                  return (
                    <span
                      key={idx}
                      className={`scared-letter ${wi === 2 ? "is-accent-word" : ""} ${
                        isLifted ? "is-lifted" : ""
                      } ${liftedIndex !== null && !isLifted ? "shake-anim" : ""}`}
                      style={
                        isLifted
                          ? {
                              transform: `translate3d(0, ${liftDir}px, 0) rotate(${liftTilt}deg) scale(1.16)`,
                            }
                          : undefined
                      }
                      onPointerEnter={() => {
                        setLiftDir(Math.random() > 0.5 ? -36 : 36);
                        setLiftTilt((Math.random() - 0.5) * 14);
                        setLiftedIndex(idx);
                      }}
                      onPointerLeave={() => setLiftedIndex(null)}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
              {wi < words.length - 1 && (
                <span style={{ display: "inline-block" }}>&nbsp;</span>
              )}
            </span>
          ))}
        </h2>

        <div className="beyond-hint">Hover · Touch · Explore</div>
      </div>
    </section>
  );
}