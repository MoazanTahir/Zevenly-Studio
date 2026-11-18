"use client";

import { useState } from "react";
import { InterestOption } from "@/config/site";

const PATHS: {
  index: string;
  title: InterestOption;
  preview: string;
  description: string;
  cta: string;
}[] = [
  {
    index: "01",
    title: "Find the right first step",
    preview: "From uncertainty to an agreed plan.",
    description:
      "Know things could work better, but not sure where to begin? We'll explore your workflows, assess where software or AI can help, and agree on a practical priority.",
    cta: "Let's find the opportunity →",
  },
  {
    index: "02",
    title: "Build something new",
    preview: "From a good idea to a working system.",
    description:
      "A customer application, a SaaS product, an internal platform or an AI workflow. We turn a defined problem into useful software.",
    cta: "Tell us about your idea →",
  },
  {
    index: "03",
    title: "Finish what is stuck",
    preview: "From a stalled build to a clear way forward.",
    description:
      "We review what exists, identify the blockers, and separate what can be kept from what needs attention.",
    cta: "Talk through the blockers →",
  },
];

export function StartingPointSection({
  onSelectInterest,
}: {
  onSelectInterest: (interest: InterestOption) => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const handleSelectCta = (e: React.MouseEvent<HTMLAnchorElement>, title: InterestOption) => {
    e.preventDefault();
    onSelectInterest(title);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const nameInput = contactEl.querySelector<HTMLInputElement>('input[name="name"]');
        nameInput?.focus();
      }, 600);
    }
  };

  return (
    <section className="wrap section" id="starting-point">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow">There&apos;s no single starting line</p>
          <h2>
            Start where{" "}
            <em>
              <span className="ink-underline">you are.</span>
            </em>
          </h2>
        </div>
        <p>Choose the situation that sounds like yours. We&apos;ll work out the next step together.</p>
      </div>

      <div className="paths" id="paths-accordion">
        {PATHS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.index}
              className={`path-item revealed ${isOpen ? "is-open" : ""}`}
            >
              <button
                className="path-trigger"
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
              >
                <span className="index">{item.index}</span>
                <h3>{item.title}.</h3>
                <span className="path-preview">{item.preview}</span>
                <span
                  className="expand"
                  style={{
                    display: "inline-block",
                    transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  ›
                </span>
              </button>

              <div
                style={{
                  display: "block",
                  maxHeight: isOpen ? "420px" : "0px",
                  opacity: isOpen ? 1 : 0,
                  visibility: isOpen ? "visible" : "hidden",
                  overflow: "hidden",
                  transition:
                    "max-height 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease, visibility 0.35s ease",
                }}
              >
                <div
                  className="path-body"
                  style={{
                    display: "block",
                    opacity: 1,
                    visibility: "visible",
                    paddingBottom: "28px",
                    transform: isOpen ? "translateY(0)" : "translateY(12px)",
                    transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <p style={{ opacity: 1, visibility: "visible", transform: "none", marginBottom: "16px" }}>
                    {item.description}
                  </p>
                  <a
                    className="link-rust"
                    href="#contact"
                    style={{ opacity: 1, visibility: "visible", transform: "none", display: "inline-flex" }}
                    onClick={(e) => handleSelectCta(e, item.title)}
                  >
                    {item.cta}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}