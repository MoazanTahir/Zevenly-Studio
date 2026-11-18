"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Check, Sparkles, RefreshCw, ArrowUpRight, LogOut } from "lucide-react";
import { ZevenlyLogo } from "@/components/brand/ZevenlyLogo";
type LeadStatus = "NEW" | "CONTACTED" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";

interface ContactLead {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  interest: string;
  project: string;
  status: LeadStatus;
  internalNotes: string | null;
  emailNotified: boolean;
  createdAt: string;
  totalFromClient?: number;
  todayFromClient?: number;
}

interface VisitorEvent {
  id: string;
  sessionId: string;
  eventType: string;
  label: string;
  path: string;
  ipHash: string | null;
  dayOfWeek: string;
  monthName: string;
  year: number;
  createdAt: string;
}

const STATUSES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
];

function formatFullDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function LiquidAdminSelect({
  value,
  options,
  onChange,
  compact = false,
}: {
  value: string;
  options: { label: string; value: string }[];
  onChange: (val: string) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const currentLabel = options.find((o) => o.value === value)?.label || value;

  return (
    <div
      ref={ref}
      className={`glass-select ${open ? "is-open" : ""}`}
      style={{ marginTop: 0, minWidth: compact ? "148px" : "185px" }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="glass-select-trigger"
        onClick={() => setOpen((p) => !p)}
        style={{
          padding: compact ? "7px 13px" : "11px 16px",
          borderRadius: compact ? "999px" : "16px",
          fontSize: compact ? "11.5px" : "13.5px",
          fontWeight: 700,
        }}
      >
        <span>{currentLabel}</span>
        <ChevronDown className="glass-select-chevron w-3.5 h-3.5" />
      </button>

      {open && (
        <div
          className="glass-select-menu"
          style={{
            opacity: 1,
            pointerEvents: "auto",
            transform: "translateY(0) scale(1)",
            zIndex: 999,
            minWidth: "180px",
            background: "rgba(250, 247, 240, 0.98)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(17, 17, 17, 0.14)",
            boxShadow: "0 22px 48px rgba(17, 17, 17, 0.16)",
          }}
        >
          {options.map((opt) => (
            <div
              key={opt.value}
              className={`glass-select-option ${value === opt.value ? "is-selected" : ""}`}
              style={{
                fontSize: compact ? "12px" : "13.5px",
                padding: "10px 14px",
                color: value === opt.value ? "#D9541E" : "#111111",
                fontWeight: value === opt.value ? 700 : 500,
              }}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              <span>{opt.label}</span>
              {value === opt.value && <Check className="w-3.5 h-3.5" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function LeadsManager({ adminEmail }: { adminEmail: string }) {
  const [activeTab, setActiveTab] = useState<"leads" | "activity">("leads");
  const [leads, setLeads] = useState<ContactLead[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"desc" | "asc">("desc");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [telemetry, setTelemetry] = useState<{
    todayInquiries: number;
    monthInquiries: number;
    todayPageViews: number;
    todayClicks: number;
    recentEvents: VisitorEvent[];
  }>({
    todayInquiries: 0,
    monthInquiries: 0,
    todayPageViews: 0,
    todayClicks: 0,
    recentEvents: [],
  });
  const [selectedLead, setSelectedLead] = useState<ContactLead | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const loadLeads = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      const params = new URLSearchParams({
        page: String(page),
        sort,
      });
      if (statusFilter) params.set("status", statusFilter);
      if (search.trim()) params.set("q", search.trim());

      const res = await fetch(`/api/admin/leads?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        window.location.assign("/");
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
      if (data.telemetry) setTelemetry(data.telemetry);

      const map: Record<string, number> = {};
      (data.counts || []).forEach((c: { status: string; _count: { _all: number } }) => {
        map[c.status] = c._count._all;
      });
      setCounts(map);
      if (!silent) setLoading(false);
    },
    [page, sort, statusFilter, search]
  );

  useEffect(() => {
    loadLeads();
    const interval = setInterval(() => loadLeads(true), 10_000);
    return () => clearInterval(interval);
  }, [loadLeads]);

  async function updateLead(id: string, patch: { status?: LeadStatus; internalNotes?: string }) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const { lead } = await res.json();
      await loadLeads(true);
      if (selectedLead?.id === id && lead) {
        setSelectedLead((prev) => (prev ? { ...prev, ...lead } : lead));
      }
      if (patch.internalNotes !== undefined) {
        setNoteSavedToast(true);
        setTimeout(() => setNoteSavedToast(false), 2500);
      }
    }
  }

  async function deleteLead(id: string) {
    if (!window.confirm("Permanently delete this lead record?")) return;
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      if (selectedLead?.id === id) setSelectedLead(null);
      await loadLeads(true);
    }
  }

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      window.location.assign("/");
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--ink)", paddingBottom: "84px" }}>
      <style>{`
        @keyframes adminFadeUp {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .admin-reveal {
          animation: adminFadeUp 0.6s cubic-bezier(.22, 1, .36, 1) both;
        }
        .admin-row {
          transition: background-color 0.25s ease, transform 0.25s cubic-bezier(.22, 1, .36, 1);
        }
        .admin-row:hover {
          background: rgba(255, 255, 255, 0.72) !important;
        }
        .admin-underline-input {
          width: 100%;
          border: 0;
          border-bottom: 1.5px solid var(--line);
          background: transparent;
          padding: 10px 4px;
          font-size: 14.5px;
          color: var(--ink);
          outline: none;
          transition: border-color 0.25s ease;
        }
        .admin-underline-input:focus {
          border-color: var(--rust);
        }
      `}</style>

      {/* Top Rust Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Floating iOS Liquid Glass Navbar */}
      <div className="wrap admin-reveal" style={{ paddingTop: "22px", paddingBottom: "30px" }}>
        <div
          className="nav-pill"
          style={{
            justifyContent: "space-between",
            width: "100%",
            padding: "10px 12px 10px 22px",
          }}
        >
          <div className="nav-brand">
            <ZevenlyLogo size={22} />
            <span>Zevenly Control Room</span>
            <span style={{ fontSize: "11px", color: "var(--muted)", textTransform: "none", letterSpacing: 0, fontWeight: 500 }}>
              · {adminEmail}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => loadLeads(false)}
              className="btn-liquid-dual"
              style={{ minHeight: "38px", padding: "8px 16px", fontSize: "12.5px" }}
            >
              <RefreshCw className="w-3.5 h-3.5" /> Sync Live
            </button>
            <a
              href="/"
              className="btn-liquid-dual"
              style={{ minHeight: "38px", padding: "8px 16px", fontSize: "12.5px" }}
            >
              Public Site <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              className="btn-primary"
              style={{ minHeight: "38px", padding: "8px 18px", fontSize: "12.5px" }}
            >
              <LogOut className="w-3.5 h-3.5" />
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      </div>

      <main className="wrap" style={{ display: "grid", gap: "34px" }}>
        {/* Hero Title */}
        <div className="admin-reveal" style={{ animationDelay: "0.06s" }}>
          <p className="eyebrow" style={{ marginBottom: "14px" }}>
            <span className="dash" /> Live CRM &amp; Visitor Telemetry
          </p>
          <h1
            style={{
              fontFamily: "var(--font-space), sans-serif",
              fontSize: "clamp(30px, 3.8vw, 50px)",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.06,
              margin: 0,
            }}
          >
            Incoming inquiries &amp;{" "}
            <em style={{ fontFamily: "Georgia, serif", fontStyle: "normal" }}>
              <span className="ink-underline">real-time activity.</span>
            </em>
          </h1>
        </div>

        {/* Bento Cream Glass Metrics */}
        <section
          className="admin-reveal"
          style={{
            animationDelay: "0.12s",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
            gap: "18px",
          }}
        >
          {[
            { label: "Today Inquiries", value: telemetry.todayInquiries, accent: true },
            { label: "This Month Leads", value: telemetry.monthInquiries, accent: false },
            { label: "New Unread", value: counts["NEW"] || 0, accent: true },
            { label: "All-Time Leads", value: total, accent: false },
            { label: "Today Visits", value: telemetry.todayPageViews, accent: false },
            { label: "Today Clicks", value: telemetry.todayClicks, accent: true },
          ].map((stat) => (
            <div key={stat.label} className="cream-glass" style={{ padding: "22px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    margin: 0,
                  }}
                >
                  {stat.label}
                </p>
                {stat.accent && <Sparkles className="w-3.5 h-3.5 text-[#D9541E]" />}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-space), sans-serif",
                  fontSize: "36px",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  margin: "10px 0 0",
                  color: stat.accent ? "var(--rust)" : "var(--ink)",
                }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Pill Mode Switcher */}
        <div className="admin-reveal" style={{ animationDelay: "0.18s", display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <button
            type="button"
            onClick={() => setActiveTab("leads")}
            className={activeTab === "leads" ? "btn-primary" : "btn-liquid-dual"}
            style={{ minHeight: "42px", padding: "10px 22px", fontSize: "13px" }}
          >
            Client Inquiries ({total})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("activity")}
            className={activeTab === "activity" ? "btn-primary" : "btn-liquid-dual"}
            style={{ minHeight: "42px", padding: "10px 22px", fontSize: "13px" }}
          >
            Live Visitor &amp; Click Logs ({telemetry.recentEvents.length})
          </button>
        </div>

        {activeTab === "leads" ? (
          <>
            {/* Premium Liquid Glass Search & Custom Dropdown Filters */}
            <section
              className="admin-reveal"
              style={{
                animationDelay: "0.22s",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "14px",
                position: "relative",
                zIndex: 40,
              }}
            >
              <div
                className="liquid-glass"
                style={{
                  flex: 1,
                  minWidth: "250px",
                  padding: "6px 18px",
                  borderRadius: "18px",
                }}
              >
                <input
                  type="search"
                  suppressHydrationWarning
                  placeholder="Search client name, email, ref code, or project..."
                  value={search}
                  onChange={(e) => {
                    setPage(1);
                    setSearch(e.target.value);
                  }}
                  className="admin-underline-input"
                  style={{ borderBottom: 0, padding: "8px 0" }}
                />
              </div>

              <LiquidAdminSelect
                value={statusFilter}
                options={[
                  { label: "All Statuses", value: "" },
                  ...STATUSES.map((s) => ({ label: s, value: s })),
                ]}
                onChange={(val) => {
                  setPage(1);
                  setStatusFilter(val);
                }}
              />

              <LiquidAdminSelect
                value={sort}
                options={[
                  { label: "Newest First", value: "desc" },
                  { label: "Oldest First", value: "asc" },
                ]}
                onChange={(val) => setSort(val as "desc" | "asc")}
              />
            </section>

            {/* Leads Table + Inspector */}
            <div
              className="admin-reveal"
              style={{
                animationDelay: "0.26s",
                display: "grid",
                gridTemplateColumns: "minmax(0, 2.1fr) minmax(300px, 1fr)",
                gap: "24px",
              }}
            >
              <div className="cream-glass" style={{ overflowX: "auto", padding: "10px" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "13.5px" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--line)", fontSize: "10.5px", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)" }}>
                      <th style={{ padding: "14px 16px" }}>Ref</th>
                      <th style={{ padding: "14px 16px" }}>Client &amp; Frequency</th>
                      <th style={{ padding: "14px 16px" }}>Starting Point</th>
                      <th style={{ padding: "14px 16px" }}>Status</th>
                      <th style={{ padding: "14px 16px" }}>Day, Date &amp; Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={5} style={{ padding: "32px", textAlign: "center", color: "var(--muted)" }}>
                          Loading inquiries...
                        </td>
                      </tr>
                    ) : leads.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ padding: "32px", textAlign: "center", color: "var(--muted)" }}>
                          No inquiries match your current filter.
                        </td>
                      </tr>
                    ) : (
                      leads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="admin-row"
                          onClick={() => {
                            setSelectedLead(lead);
                            setNotesDraft(lead.internalNotes || "");
                          }}
                          style={{
                            borderBottom: "1px solid rgba(206, 199, 186, 0.45)",
                            cursor: "pointer",
                            background: selectedLead?.id === lead.id ? "rgba(217, 84, 30, 0.09)" : "transparent",
                          }}
                        >
                          <td style={{ padding: "14px 16px", fontFamily: "ui-monospace, monospace", fontWeight: 700, fontSize: "12px", color: "var(--rust)" }}>
                            {lead.referenceCode}
                          </td>
                          <td style={{ padding: "14px 16px" }}>
                            <div style={{ fontWeight: 600 }}>{lead.name}</div>
                            <div style={{ fontSize: "12px", color: "var(--muted)" }}>{lead.email}</div>
                            <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--rust-dark)", marginTop: "3px" }}>
                              {lead.todayFromClient ?? 0} today · {lead.totalFromClient ?? 1} total
                            </div>
                          </td>
                          <td style={{ padding: "14px 16px", fontSize: "12.5px" }}>{lead.interest}</td>
                          <td style={{ padding: "14px 16px" }}>
                            <LiquidAdminSelect
                              compact
                              value={lead.status}
                              options={STATUSES.map((s) => ({ label: s, value: s }))}
                              onChange={(val) =>
                                updateLead(lead.id, { status: val as LeadStatus })
                              }
                            />
                          </td>
                          <td style={{ padding: "14px 16px", fontSize: "12px", color: "var(--muted)", whiteSpace: "nowrap" }}>
                            {formatFullDateTime(lead.createdAt)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                <div style={{ padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "var(--muted)" }}>
                  <span>
                    Page {page} of {totalPages}
                  </span>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="btn-liquid-dual"
                      style={{ minHeight: "34px", padding: "6px 14px", fontSize: "12px", opacity: page <= 1 ? 0.4 : 1 }}
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="btn-liquid-dual"
                      style={{ minHeight: "34px", padding: "6px 14px", fontSize: "12px", opacity: page >= totalPages ? 0.4 : 1 }}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>

              {/* Liquid Glass Inspector Panel */}
              <aside className="liquid-glass" style={{ borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "18px" }}>
                {selectedLead ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "ui-monospace, monospace", fontSize: "12px", fontWeight: 700, color: "var(--rust)" }}>
                        {selectedLead.referenceCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteLead(selectedLead.id)}
                        style={{ fontSize: "12px", fontWeight: 600, color: "var(--rust-dark)", textDecoration: "underline" }}
                      >
                        Delete Lead
                      </button>
                    </div>
                    <div>
                      <h2 style={{ fontFamily: "var(--font-space), sans-serif", fontSize: "24px", fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
                        {selectedLead.name}
                      </h2>
                      <p style={{ fontSize: "13px", color: "var(--muted)", margin: "4px 0" }}>{selectedLead.email}</p>
                      <p style={{ fontSize: "12px", color: "var(--muted)", margin: 0 }}>
                        {formatFullDateTime(selectedLead.createdAt)}
                      </p>
                    </div>
                    <div
                      style={{
                        padding: "16px",
                        borderRadius: "16px",
                        background: "rgba(255, 255, 255, 0.85)",
                        border: "1px solid var(--line)",
                        fontSize: "13.5px",
                        lineHeight: 1.65,
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {selectedLead.project}
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px", color: "var(--muted)" }}>
                        Internal Engineering Notes
                      </label>
                      <textarea
                        rows={4}
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Write scope notes, pricing estimate, or follow-up plan..."
                        className="admin-underline-input"
                        style={{ resize: "vertical", lineHeight: 1.6 }}
                      />
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px" }}>
                        <button
                          type="button"
                          onClick={() =>
                            updateLead(selectedLead.id, { internalNotes: notesDraft })
                          }
                          className="btn-primary"
                          style={{ minHeight: "40px", padding: "10px 20px", fontSize: "12.5px" }}
                        >
                          Save Notes ↗
                        </button>
                        {noteSavedToast && (
                          <span style={{ fontSize: "12px", fontWeight: 600, color: "#15803d" }}>
                            ✓ Saved
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>
                    Select any client inquiry from the table to inspect full project details, submission frequency, and manage internal notes.
                  </p>
                )}
              </aside>
            </div>
          </>
        ) : (
          /* Live Visitor & Click Stream */
          <div className="cream-glass admin-reveal" style={{ overflowX: "auto", padding: "10px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "13.5px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--line)", fontSize: "10.5px", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)" }}>
                  <th style={{ padding: "14px 16px" }}>Event</th>
                  <th style={{ padding: "14px 16px" }}>Button / Page Clicked</th>
                  <th style={{ padding: "14px 16px" }}>Session / IP Hash</th>
                  <th style={{ padding: "14px 16px" }}>Day, Month &amp; Year</th>
                  <th style={{ padding: "14px 16px" }}>Exact Time (PKT)</th>
                </tr>
              </thead>
              <tbody>
                {telemetry.recentEvents.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ padding: "32px", textAlign: "center", color: "var(--muted)" }}>
                      No visitor activity recorded yet.
                    </td>
                  </tr>
                ) : (
                  telemetry.recentEvents.map((ev) => (
                    <tr key={ev.id} className="admin-row" style={{ borderBottom: "1px solid rgba(206, 199, 186, 0.45)" }}>
                      <td style={{ padding: "14px 16px" }}>
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: "999px",
                            fontSize: "11px",
                            fontWeight: 700,
                            background:
                              ev.eventType === "WHATSAPP_CLICK"
                                ? "rgba(21, 128, 61, 0.14)"
                                : ev.eventType === "BUTTON_CLICK"
                                ? "rgba(217, 84, 30, 0.14)"
                                : "rgba(17, 17, 17, 0.08)",
                            color:
                              ev.eventType === "WHATSAPP_CLICK"
                                ? "#15803d"
                                : ev.eventType === "BUTTON_CLICK"
                                ? "var(--rust-dark)"
                                : "var(--ink)",
                          }}
                        >
                          {ev.eventType}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px", fontWeight: 600 }}>{ev.label}</td>
                      <td style={{ padding: "14px 16px", fontFamily: "ui-monospace, monospace", fontSize: "12px", color: "var(--muted)" }}>
                        {ev.sessionId.slice(0, 14)} · {ev.ipHash?.slice(0, 8)}
                      </td>
                      <td style={{ padding: "14px 16px", fontSize: "12.5px" }}>
                        {ev.dayOfWeek}, {ev.monthName} {ev.year}
                      </td>
                      <td style={{ padding: "14px 16px", fontSize: "12px", color: "var(--muted)", whiteSpace: "nowrap" }}>
                        {formatFullDateTime(ev.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}