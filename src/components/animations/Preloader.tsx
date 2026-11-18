"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.getElementById("site-header")?.classList.add("show");
          window.dispatchEvent(new Event("Zevenly:ready"));
        },
      });
      tl.to(".loader-dot", {
        x: 0,
        y: 0,
        duration: 0.45,
        stagger: 0.04,
        ease: "power3.inOut",
      })
        .to(".loader-center", { opacity: 1, duration: 0.2 }, "-=0.2")
        .to(el, { opacity: 0, duration: 0.35, ease: "power2.out" })
        .set(el, { display: "none" });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div id="preloader" ref={rootRef} aria-hidden="true">
      <div className="loader-dot" style={{ transform: "translate(0,-84px)" }} />
      <div className="loader-dot" style={{ transform: "translate(72px,-42px)" }} />
      <div className="loader-dot" style={{ transform: "translate(72px,42px)" }} />
      <div className="loader-dot" style={{ transform: "translate(0,84px)" }} />
      <div className="loader-dot" style={{ transform: "translate(-72px,42px)" }} />
      <div className="loader-dot" style={{ transform: "translate(-72px,-42px)" }} />
      <svg
        className="loader-center"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2L22 7L12 12L2 7L12 2Z" />
        <path d="M2 17L12 22L22 17" />
        <path d="M2 12L12 17L22 12" />
      </svg>
    </div>
  );
}