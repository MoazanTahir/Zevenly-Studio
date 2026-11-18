"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  let sid = sessionStorage.getItem("zv_sid");
  if (!sid) {
    sid = `zv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem("zv_sid", sid);
  }
  return sid;
}

export function trackEvent(eventType: string, label: string, path = "/") {
  const payload = JSON.stringify({
    sessionId: getSessionId(),
    eventType,
    label,
    path,
  });

  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const blob = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon("/api/track", blob);
  } else {
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }
}

export function TelemetryTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("PAGE_VIEW", `Opened ${pathname || "/"}`, pathname || "/");
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("button, a");
      if (!target) return;

      const label =
        target.getAttribute("aria-label") ||
        target.textContent?.trim().replace(/\s+/g, " ").slice(0, 120) ||
        "Unnamed Control";

      const href = target.getAttribute("href") || "";
      const isWhatsApp = href.includes("wa.me");
      const eventType = isWhatsApp ? "WHATSAPP_CLICK" : "BUTTON_CLICK";

      trackEvent(eventType, label, window.location.pathname);
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}