"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function ScrollEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", (e: { progress: number }) => {
      ScrollTrigger.update();
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${e.progress})`;
      }
    });

    const tickerFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(500, 33);

    // Reveal observer
    let io: IntersectionObserver | null = null;
    if (!prefersReduced && "IntersectionObserver" in window) {
      document.documentElement.classList.add("js-motion");
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => io?.observe(el));
    } else {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("revealed"));
    }

    const ctx = gsap.context(() => {
      // Animated counters
      document.querySelectorAll<HTMLElement>(".count-num").forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        const pad = parseInt(el.dataset.pad || "0", 10);

        const fmt = (v: number) => {
          let s = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString();
          if (pad > 0) s = s.padStart(pad, "0");
          return s + suffix;
        };

        el.textContent = fmt(0);
        const state = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(state, {
              val: target,
              duration: 1.5,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = fmt(state.val);
              },
            });
          },
        });
      });

      // Progress rings
      document.querySelectorAll<SVGCircleElement>(".progress-ring-circle").forEach((circle) => {
        ScrollTrigger.create({
          trigger: circle,
          start: "top 85%",
          once: true,
          onEnter: () => {
            const pct = Number(circle.dataset.pct || 0);
            circle.style.strokeDashoffset = String(283 * ((100 - pct) / 100));
          },
        });
      });

      // Metrics dynamic scroll gap
      const metricsGrid = document.getElementById("metrics-grid");
      if (metricsGrid && !prefersReduced && window.innerWidth > 700) {
        gsap.fromTo(
          metricsGrid,
          { gap: "38px" },
          {
            gap: "10px",
            ease: "none",
            scrollTrigger: {
              trigger: "#metrics",
              start: "top 82%",
              end: "bottom 18%",
              scrub: 0.35,
            },
          }
        );
      }

      // 3D Footer reveal
      const footerEl = document.getElementById("site-footer");
      if (footerEl && !prefersReduced) {
        gsap.fromTo(
          footerEl,
          { rotateX: 16, y: 40, opacity: 0.7 },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#footer-stage",
              start: "top 95%",
              end: "bottom bottom",
              scrub: 0.4,
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
      io?.disconnect();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, []);

  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
}