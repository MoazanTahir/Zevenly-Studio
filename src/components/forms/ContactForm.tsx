"use client";

import { useState } from "react";
import { InterestOption } from "@/config/site";
import { LiquidSelect } from "./LiquidSelect";

export function ContactForm({
  interest,
  onInterestChange,
}: {
  interest: InterestOption;
  onInterestChange: (val: InterestOption) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [whatsappFollowupUrl, setWhatsappFollowupUrl] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    setStatusMessage(null);
    setReferenceCode(null);
    setWhatsappFollowupUrl(null);
    setIsError(false);

    if (name.trim().length < 2 || !email.includes("@") || project.trim().length < 10) {
      setIsError(true);
      setStatusMessage(
        "Please add your name, work email, and at least 10 characters about your project."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          interest,
          project: project.trim(),
          website: honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setIsError(true);
        setStatusMessage(data.error || "Unable to submit your inquiry right now.");
        return;
      }

      setIsError(false);
      setReferenceCode(data.referenceCode);
      setStatusMessage(
        "Inquiry sent successfully! Our engineering team has received your details and will respond shortly."
      );
      if (data.whatsappUrl) {
        setWhatsappFollowupUrl(data.whatsappUrl);
      }
      setName("");
      setEmail("");
      setProject("");
    } catch {
      setIsError(true);
      setStatusMessage("Network interruption. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit} data-reveal noValidate>
      {/* Honeypot field hidden from users & ignored by browser autofill extensions */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        <input
          type="text"
          name="hp_company_url_trap"
          tabIndex={-1}
          autoComplete="new-password"
          data-lpignore="true"
          data-form-type="other"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="form-grid">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            suppressHydrationWarning
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
          />
        </label>
        <label>
          Work email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={200}
            suppressHydrationWarning
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
          />
        </label>
      </div>

      <label>
        Where are you starting?
        <LiquidSelect value={interest} onChange={onInterestChange} />
      </label>

      <label>
        What&apos;s getting in the way?
        <textarea
          name="project"
          required
          minLength={10}
          maxLength={3000}
          rows={3}
          suppressHydrationWarning
          value={project}
          onChange={(e) => setProject(e.target.value)}
          placeholder="The process, the idea, or the thing that's taking too long."
        />
      </label>

      <button className="btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Sending inquiry..." : "Send inquiry"}{" "}
        <span className="arrow">↗</span>
      </button>

      <p className="contact-hint">
        Stored securely in our engineering queue. Optional WhatsApp handoff appears after confirmation.
      </p>

      {statusMessage && (
        <div
          id="form-status"
          role="status"
          aria-live="polite"
          style={{
            marginTop: "16px",
            padding: "16px 18px",
            borderRadius: "14px",
            border: `1px solid ${isError ? "#AC3D12" : "#15803d"}`,
            backgroundColor: isError ? "rgba(172, 61, 18, 0.08)" : "rgba(21, 128, 61, 0.09)",
            color: isError ? "#AC3D12" : "#111111",
            fontSize: "0.95rem",
            lineHeight: 1.5,
          }}
        >
          {referenceCode && (
            <div style={{ fontWeight: 700, marginBottom: "4px", color: "#15803d" }}>
              ✓ Reference ID: {referenceCode}
            </div>
          )}
          <p style={{ margin: 0 }}>{statusMessage}</p>
          {whatsappFollowupUrl && (
            <a
              href={whatsappFollowupUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "10px",
                fontWeight: 600,
                color: "#D9541E",
                textDecoration: "underline",
              }}
            >
              Continue on WhatsApp →
            </a>
          )}
        </div>
      )}
    </form>
  );
}