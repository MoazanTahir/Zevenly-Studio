"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function WorkflowSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { illustrativeBenchmarks: b } = siteConfig;

  useEffect(() => {
    const el = wrapRef.current;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { rotateY: -14, rotateX: 8, y: 30 },
        {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#workflow",
            start: "top 85%",
            end: "center center",
            scrub: 0.6,
          },
        }
      );
    }, el);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, { rotateY: nx * 14, rotateX: -ny * 12, duration: 0.4, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power3.out" });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      ctx.revert();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="workflow wrap" id="workflow">
      <div className="workflow-grid">
        <div data-reveal>
          <p className="eyebrow">Scale your operations</p>
          <h2>One platform for the whole client pipeline.</h2>
          <p>
            Deploy structured web infrastructures. Our stack connects lead capture,
            internal triage dashboards, and CRM integrations cleanly.
          </p>
          <a className="btn-primary" href="#contact">
            Start a pipeline build <span className="arrow">↗</span>
          </a>
        </div>

        <div className="terminal-3d-wrap" ref={wrapRef} data-reveal>
          <div className="terminal-card cream-glass">
            <div className="terminal-header">
              <h4>Z-Vector Client Terminal</h4>
              <span className="terminal-live-tag">● ARCHITECTURE PREVIEW</span>
            </div>
            <div className="pipeline-flow" aria-hidden="true">
              <div className="pipe-node">
                Ingest<span>API / Webhooks</span>
              </div>
              <div className="pipe-connector" />
              <div className="pipe-node">
                AI Engine<span>Routing &amp; Logic</span>
              </div>
              <div className="pipe-connector" />
              <div className="pipe-node">
                CRM Sync<span>Real-Time</span>
              </div>
            </div>
            <div className="terminal-stats">
              <div className="terminal-stat">
                <div className="k">Target conversion lift</div>
                <div className="v">
                  <span className="count-num" data-target={b.conversionLiftPct} data-suffix="%">
                    0%
                  </span>
                </div>
              </div>
              <div className="terminal-stat">
                <div className="k">Availability design</div>
                <div className="v rust">
                  <span className="count-num" data-target={b.availabilityTargetPct} data-suffix="%">
                    0%
                  </span>
                </div>
              </div>
            </div>
            <div className="terminal-status">System status: All nodes synchronized.</div>
          </div>
        </div>
      </div>
    </section>
  );
}