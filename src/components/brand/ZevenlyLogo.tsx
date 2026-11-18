export function ZevenlyLogo({
  size = 24,
  inverted = false,
}: {
  size?: number;
  inverted?: boolean;
}) {
  const primary = inverted ? "#FAF7F0" : "#111111";
  const accent = "#D9541E";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      {/* Top Rounded Bar */}
      <rect x="6" y="5.5" width="24" height="4.4" rx="2.2" fill={primary} />

      {/* Z Upper-Right Diagonal Flow (Rust Orange) */}
      <path
        d="M27.6 12.2L22.2 16.5"
        stroke={accent}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Integrated Middle E Bar */}
      <rect x="11.5" y="15.8" width="13.5" height="4.4" rx="2.2" fill={accent} />

      {/* Z Lower-Left Diagonal Flow (Rust Orange) */}
      <path
        d="M13.8 19.5L8.4 23.8"
        stroke={accent}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Lower Anchor Pill */}
      <rect x="15.9" y="21.4" width="4.2" height="3.2" rx="1.6" fill={primary} />

      {/* Bottom Rounded Base */}
      <rect x="6" y="26.1" width="24" height="4.4" rx="2.2" fill={primary} />
    </svg>
  );
}