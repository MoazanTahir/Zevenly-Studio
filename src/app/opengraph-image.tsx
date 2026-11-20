import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Zevenly Studio — Software Engineering & AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FAF7F0",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              background: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#D9541E",
              fontSize: "26px",
              fontWeight: 800,
            }}
          >
            Z
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            ZEVENLY STUDIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Less busywork. Better systems.{" "}
            <span style={{ color: "#D9541E" }}>More room for real business.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#444444" }}>
            Custom Web Platforms · Mobile Apps · AI Voice Agents · Workflow Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(17,17,17,0.12)",
            paddingTop: "24px",
            fontSize: "22px",
            fontWeight: 600,
          }}
        >
          <span>zevenly-studio.vercel.app</span>
          <span style={{ color: "#D9541E" }}>Engineered for What&apos;s Next ↗</span>
        </div>
      </div>
    ),
    { ...size }
  );
}