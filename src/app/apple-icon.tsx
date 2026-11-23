import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#111111",
          borderRadius: "42px",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 36 36" fill="none">
          <rect width="36" height="36" rx="9" fill="#111111" />
          <rect x="7" y="6.5" width="22" height="4.2" rx="2.1" fill="#FAF7F0" />
          <path d="M26.8 12.8L22.2 16.6" stroke="#D9541E" strokeWidth="4" strokeLinecap="round" />
          <rect x="12" y="15.9" width="12.5" height="4.2" rx="2.1" fill="#D9541E" />
          <path d="M13.8 19.4L9.2 23.2" stroke="#D9541E" strokeWidth="4" strokeLinecap="round" />
          <rect x="16" y="21.2" width="4" height="3" rx="1.5" fill="#FAF7F0" />
          <rect x="7" y="25.3" width="22" height="4.2" rx="2.1" fill="#FAF7F0" />
        </svg>
      </div>
    ),
    { ...size }
  );
}