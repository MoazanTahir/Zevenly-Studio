"use client";

import { useEffect } from "react";

function buildMask(text: string) {
  const c = document.createElement("canvas");
  c.width = 1350;
  c.height = 340;
  const pen = c.getContext("2d");
  if (!pen) return [];
  pen.font = '700 225px "Space Grotesk", Arial, sans-serif';
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillStyle = "#fff";
  pen.fillText(text, 675, 170);
  const data = pen.getImageData(0, 0, 1350, 340).data;
  const xy: [number, number][] = [];
  let minX = 1350, maxX = 0, minY = 340, maxY = 0;

  for (let y = 0; y < 340; y += 2) {
    for (let x = 0; x < 1350; x += 2) {
      if ((data[(y * 1350 + x) * 4 + 3] ?? 0) > 125) {
        xy.push([x, y]);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const wSpan = Math.max(1, maxX - minX);
  const hSpan = Math.max(1, maxY - minY);
  return xy.map(([x, y]) => ({
    x: (x - (maxX + minX) / 2) / wSpan,
    y: (y - (maxY + minY) / 2) / wSpan,
    aspect: hSpan / wSpan,
  }));
}

export function ParticleSwarmManager() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const originalCanvas = document.getElementById("particles") as HTMLCanvasElement | null;
    if (!originalCanvas) return;
    const ctx = originalCanvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const heroSlot = document.getElementById("hero-particle-slot");
    const painSection = document.querySelector<HTMLElement>(".problems");
    const journeyEl = document.querySelector<HTMLElement>(".journey");
    const contactEl = document.querySelector<HTMLElement>(".contact");
    if (!heroSlot || !painSection || !journeyEl || !contactEl) return;

    const articles = [...painSection.querySelectorAll<HTMLElement>("article")];
    const painSlot = document.getElementById("pain-particle-slot");
    const journeySlot = document.getElementById("journey-particle-slot");
    const capabilitiesSlot = document.getElementById("capabilities-particle-slot");
    const contactSlot = document.getElementById("contact-particle-slot");
    const counter = document.getElementById("pain-counter");

    if (!painSlot || !journeySlot || !contactSlot || !counter) return;

    const slots = [
      heroSlot,
      painSlot,
      journeySlot,
      ...(capabilitiesSlot ? [capabilitiesSlot] : []),
      contactSlot,
    ];
    const originalParent = originalCanvas.parentElement;

    document.body.appendChild(originalCanvas);
    originalCanvas.className = "travelling-swarm";

    const WORDS = [
      "boring.",
      "repeat.",
      "stalled.",
      "unused.",
      "build.",
      "capabilities.",
      "better.",
    ];
    const masks = new Map(WORDS.map((w) => [w, buildMask(w)]));

    interface Particle {
      x: number; y: number; z: number;
      vx: number; vy: number; vz: number;
      r: number; seed: number; phase: number;
    }

    let width = 0, height = 0;
    let particles: Particle[] = [];
    let frameId = 0, last = 0, birth = 0, burst = 1;
    let active: HTMLElement | null = null;
    let word = "", oldScroll = window.scrollY, speed = 0, painStep = -1;
    const pointer = { x: -10000, y: -10000 };

    const rand = (i: number, k: number) => {
      const v = Math.sin(i * 19.73 + k * 71.9) * 43758.5;
      return v - Math.floor(v);
    };
    const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      originalCanvas!.width = width * d;
      originalCanvas!.height = height * d;
      ctx!.setTransform(d, 0, 0, d, 0, 0);

      const isMobile = width < 768;
      const cap = isMobile ? 950 : 1950;
      particles = Array.from({ length: cap }, (_, i) => particles[i] || {
        x: width * (0.15 + rand(i, 1) * 0.75),
        y: height * rand(i, 2),
        z: (rand(i, 3) - 0.5) * 90,
        vx: 0, vy: 0, vz: 0,
        r: isMobile ? 1.05 + rand(i, 4) * 0.65 : 1.15 + rand(i, 4) * 0.75,
        seed: rand(i, 5),
        phase: rand(i, 6) * 6.28,
      });

      document.documentElement.classList.add("canvas-ready");
      document.documentElement.classList.toggle("motion-story", !prefersReduced.matches);
      wake();
    }

    function updateStory() {
      if (!articles.length || !painSection || !counter || !painSlot) return;
      const box = painSection.getBoundingClientRect();
      const totalScroll = Math.max(1, box.height - height);
      const progress = prefersReduced.matches ? 0 : clamp(-box.top / totalScroll, 0, 1);
      const stage = progress * (articles.length - 1);

      articles.forEach((art, i) => {
        let yPct = 0, opacity = 1, scale = 1;
        if (i === 0) {
          const t1 = clamp(stage, 0, 1);
          yPct = -t1 * 65; opacity = 1 - t1; scale = 1 - t1 * 0.05;
        } else if (i === 1) {
          if (stage <= 1) {
            const tIn = clamp(stage, 0, 1);
            yPct = (1 - tIn) * 100; opacity = tIn; scale = 0.96 + tIn * 0.04;
          } else {
            const tOut = clamp(stage - 1, 0, 1);
            yPct = -tOut * 65; opacity = 1 - tOut; scale = 1 - tOut * 0.05;
          }
        } else if (i === 2) {
          const tIn = clamp(stage - 1, 0, 1);
          yPct = (1 - tIn) * 100; opacity = tIn; scale = 0.96 + tIn * 0.04;
        }
        art.style.transform = `translate3d(0, ${yPct}%, 0) scale(${scale})`;
        art.style.opacity = opacity.toFixed(3);
        art.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
      });

      const lineScale = 0.3333 + progress * 0.6667;
      const bar = counter.querySelector("i");
      if (bar) bar.style.transform = `scaleX(${lineScale.toFixed(4)})`;

      const idx = Math.min(articles.length - 1, Math.round(stage));
      if (idx !== painStep) {
        painStep = idx;
        painSlot.dataset.word = ["repeat.", "stalled.", "unused."][idx] || "repeat.";
        const sp = counter.querySelector("span");
        if (sp) sp.textContent = `0${idx + 1} / 03`;
      }
    }

    function draw(now: number) {
      frameId = 0;
      if (document.hidden) return;
      if (!birth) birth = now;
      const dt = clamp((now - last) / 16.667 || 1, 0.25, 2);
      last = now;
      updateStory();

      const rects = slots.map((el) => el.getBoundingClientRect());
      let picked = -1, score = -Infinity;
      rects.forEach((r, i) => {
        if (r.bottom <= 0 || r.top >= height || r.width <= 10 || r.height <= 10) return;
        const shown = (Math.min(r.bottom, height) - Math.max(0, r.top)) / Math.min(height, r.height);
        const v = shown - (Math.abs((r.top + r.bottom) / 2 - height / 2) / height) * 0.4;
        if (v > score) { score = v; picked = i; }
      });

      ctx!.clearRect(0, 0, originalCanvas!.width, originalCanvas!.height);
      if (picked === -1) return;

      const next = slots[picked]!;
      const r = rects[picked]!;
      if (active !== next || word !== next.dataset.word) {
        active = next;
        word = next.dataset.word || "boring.";
        burst = 1;
      }
      const mask = masks.get(word);
      if (!mask || !mask[0]) return;

      const safeW = Math.min(r.width * 0.92, width - 32);
      const safeH = r.height * 0.78;
      const size = Math.max(120, Math.min(safeW, safeH / mask[0].aspect));
      const cx = clamp(r.left + r.width / 2, size * 0.52 + 12, width - size * 0.52 - 12);
      const cy = r.top + r.height * 0.46;

      speed = speed * 0.82 + Math.min(90, Math.abs(window.scrollY - oldScroll)) * 0.18;
      oldScroll = window.scrollY;
      burst *= Math.pow(0.94, dt);
      const intro = clamp((now - birth) / 1400, 0, 1);
      const darkRect = journeyEl!.getBoundingClientRect();
      const t = now * 0.0005;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        const m = mask[Math.floor(p.seed * (mask.length - 1))]!;
        const depth = Math.sin(p.phase + t * 0.3) * 1.8;
        const tx = cx + m.x * size;
        const ty = cy + m.y * size;

        if (prefersReduced.matches) {
          p.x = tx; p.y = ty; p.z = 0;
        } else {
          const spring = 0.02 + 0.02 * intro;
          const energy = 0.13 + burst * 2.6 + speed * 0.045;
          p.vx += (tx - p.x) * spring * dt + (Math.sin(p.y * 0.009 + t + p.phase) + Math.cos(p.z * 0.023 - t)) * energy * dt;
          p.vy += (ty - p.y) * spring * dt + (Math.cos(p.x * 0.008 - t + p.phase) - Math.sin(p.z * 0.017 + t)) * energy * dt;
          p.vz += (depth - p.z) * 0.02 * dt + Math.sin(t + p.phase) * energy * 0.4 * dt;

          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 85 && d > 1) {
            const f = (1 - d / 85) * 2.8 * dt;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
            p.vz += f * (p.seed - 0.5);
          }

          const fr = Math.pow(0.8, dt);
          p.vx *= fr; p.vy *= fr; p.vz *= fr;
          p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        }

        const persp = 700 / (700 + p.z);
        const x = cx + (p.x - cx) * persp;
        const y = cy + (p.y - cy) * persp;
        const moving = Math.hypot(p.vx, p.vy) > 5;
        const inDark = y >= darkRect.top && y <= darkRect.bottom;
        const color = p.seed > 0.89 || (moving && p.seed > 0.58) ? "#D9541E" : inDark ? "#F3EEE3" : "#111111";

        ctx!.fillStyle = color;
        ctx!.globalAlpha = 0.78 + p.seed * 0.22;
        const rad = p.r * persp;
        ctx!.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      ctx!.globalAlpha = 1;
      if (!prefersReduced.matches) wake();
    }

    function wake() {
      if (!frameId && !document.hidden) frameId = requestAnimationFrame(draw);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
    };
    const onPointerLeave = () => { pointer.x = pointer.y = -10000; };
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(frameId); frameId = 0; }
      else { last = performance.now(); wake(); }
    };

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    resize();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (originalParent && originalCanvas.parentElement === document.body) {
        originalParent.appendChild(originalCanvas);
        originalCanvas.className = "";
      }
    };
  }, []);

  return null;
}