import { Network, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MetricsSection() {
  const { illustrativeBenchmarks: b } = siteConfig;

  return (
    <section className="metrics-section wrap" id="metrics">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow">Engineered for scale</p>
          <h2>Numbers that hold up.</h2>
        </div>
        <p>
          Every system we ship is instrumented — latency, conversion, uptime — and
          reviewed with the team that owns it. ({b.disclaimer}.)
        </p>
      </div>

      <div className="metrics-grid" id="metrics-grid">
        <div className="metric-card cream-glass" data-reveal>
          <svg className="card-bg-anim" viewBox="0 0 240 240" preserveAspectRatio="none">
            <defs>
              <pattern id="iso-audit-pat" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D9541E" strokeWidth="0.9" opacity="0.45" />
                <path d="M 0 40 L 40 0" fill="none" stroke="#111111" strokeWidth="0.6" opacity="0.22" />
              </pattern>
            </defs>
            <rect className="audit-grid-pattern" x="0" y="0" width="320" height="320" fill="url(#iso-audit-pat)" />
          </svg>
          <div style={{ position: "relative", width: 64, height: 64 }}>
            <svg className="progress-ring" width="64" height="64" viewBox="0 0 100 100">
              <circle stroke="rgba(17,17,17,.08)" strokeWidth="6" fill="transparent" r="45" cx="50" cy="50" />
              <circle
                className="progress-ring-circle"
                stroke="#D9541E"
                strokeWidth="6"
                fill="transparent"
                r="45"
                cx="50"
                cy="50"
                data-pct={b.auditScore}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              <span className="count-num" data-target={b.auditScore} data-suffix="%">
                0%
              </span>
            </div>
          </div>
          <div>
            <h3>Performance audit target</h3>
            <p>Target efficiency benchmark across edge-deployed modules.</p>
          </div>
        </div>

        <div className="metric-card wide cream-glass" data-reveal>
          <svg className="card-bg-anim" viewBox="0 0 600 400" preserveAspectRatio="none">
            <path className="neural-flow" d="M-20 80 C 160 20, 320 220, 620 120" fill="none" stroke="#D9541E" strokeWidth="1.8" />
            <path className="neural-flow slow" d="M-20 260 C 200 340, 400 120, 620 280" fill="none" stroke="#111111" strokeWidth="1.2" opacity="0.35" />
            <path className="neural-flow" d="M-20 170 C 240 140, 360 280, 620 190" fill="none" stroke="#D9541E" strokeWidth="1.2" opacity="0.6" />
          </svg>
          <div className="metric-icon">
            <Network className="w-7 h-7 text-[#D9541E]" />
          </div>
          <div>
            <h3 style={{ fontSize: "clamp(22px,2.4vw,32px)" }}>Neural routing architecture</h3>
            <p style={{ fontSize: 14, maxWidth: 440 }}>
              B2B API integrations mapping directly into your automated workflows with low-latency event handling.
            </p>
          </div>
        </div>

        <div className="metric-card tall cream-glass" data-reveal>
          <svg className="card-bg-anim" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">
            <polygon className="hex-lattice" points="150,55 232,102 232,198 150,245 68,198 68,102" fill="none" stroke="#D9541E" strokeWidth="1.3" strokeDasharray="14 8" />
            <polygon className="hex-lattice rev" points="150,82 209,116 209,184 150,218 91,184 91,116" fill="none" stroke="#111111" strokeWidth="1" strokeDasharray="8 6" opacity="0.4" />
          </svg>
          <div
            style={{
              height: "50%",
              display: "grid",
              placeItems: "center",
              background: "rgba(255,255,255,.55)",
              borderRadius: 18,
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: "rgba(217,84,30,.1)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <ShieldCheck className="w-7 h-7 text-[#D9541E]" />
            </div>
          </div>
          <div>
            <h3>Defense-in-depth security</h3>
            <p>Validated server boundaries and encrypted transport end-to-end.</p>
          </div>
        </div>

        <div className="metric-card cream-glass" data-reveal>
          <svg className="card-bg-anim" viewBox="0 0 300 200" preserveAspectRatio="none">
            <rect className="latency-beam" x="0" y="38" width="120" height="1.5" fill="#D9541E" opacity="0.55" />
            <rect className="latency-beam" x="0" y="102" width="150" height="1.5" fill="#111111" opacity="0.25" />
            <rect className="latency-beam" x="0" y="164" width="100" height="1.5" fill="#D9541E" opacity="0.55" />
          </svg>
          <div className="metric-huge">
            <span className="count-num" data-target={b.latencyTargetMs} data-decimals="1">
              0.0
            </span>
            <span className="unit">ms</span>
          </div>
          <p style={{ fontWeight: 600 }}>Target edge routing response budget.</p>
        </div>

        <div
          className="metric-card cream-glass"
          style={{ padding: 0, alignItems: "center", justifyContent: "center", position: "relative" }}
          data-reveal
        >
          <svg className="card-bg-anim" viewBox="0 0 400 200" preserveAspectRatio="none">
            <path d="M0 100 Q 100 40, 200 100 T 400 100" fill="none" stroke="#D9541E" strokeWidth="2.5">
              <animate
                attributeName="d"
                values="M0 100 Q 100 40, 200 100 T 400 100; M0 100 Q 100 160, 200 100 T 400 100; M0 100 Q 100 40, 200 100 T 400 100"
                dur="5s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
          <div className="wave-badge">Live waveform</div>
        </div>
      </div>
    </section>
  );
}