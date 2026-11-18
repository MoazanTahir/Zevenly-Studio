"use client";

import { useState } from "react";

export function HeroSection() {
  const [touched, setTouched] = useState(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero wrap" id="hero">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="dash" /> AI &amp; Software · Built around your business
        </p>
        <h1>
          Less busywork. Better systems.
          <br />
          <em>
            More room for <span className="ink-underline">real business.</span>
          </em>
        </h1>
        <p className="intro">
          We find the work slowing you down, engineer the right system, and help
          your team use it with confidence.
        </p>
        <div className="hero-actions">
          <a
            className="btn-primary"
            href="#starting-point"
            onClick={(e) => handleSmoothScroll(e, "#starting-point")}
          >
            Find my starting point <span className="arrow">↗</span>
          </a>
          <a
            className={`btn-liquid-dual ${touched ? "is-touched" : ""}`}
            href="#journey"
            onClick={(e) => handleSmoothScroll(e, "#journey")}
            onTouchStart={() => setTouched(true)}
            onTouchEnd={() => setTimeout(() => setTouched(false), 650)}
          >
            Explore the journey →
          </a>
        </div>
        <p className="hero-fine">A conversation first. A clear scope before we build.</p>
      </div>

      <div
        className="particle-scene"
        id="hero-particle-slot"
        data-word="boring."
        aria-hidden="true"
      >
        <canvas id="particles" />
        <span className="particle-fallback">boring.</span>
        <div className="motion-caption">
          <span className="status-dot" />
          <span>Ordinary work. Extraordinary potential.</span>
          <span>SCROLL ↓</span>
        </div>
      </div>

      <div className="hero-rail">
        <span>
          <small className="count-num" data-target="1" data-pad="2">01</small> Understand
        </span>
        <span>
          <small className="count-num" data-target="2" data-pad="2">02</small> Build
        </span>
        <span>
          <small className="count-num" data-target="3" data-pad="2">03</small> Adopt
        </span>
        <span>A better way to work.</span>
      </div>
    </section>
  );
}