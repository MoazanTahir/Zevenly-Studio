"use client";

import { InterestOption } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactSection({
  interest,
  onInterestChange,
}: {
  interest: InterestOption;
  onInterestChange: (val: InterestOption) => void;
}) {
  return (
    <section className="wrap section contact" id="contact">
      <div className="contact-grid">
        <div data-reveal>
          <p className="eyebrow">Start a conversation</p>
          <h2>
            Bring us the{" "}
            <em>
              <span className="ink-underline">bottleneck.</span>
            </em>
          </h2>
          <p className="intro">
            Tell us what&apos;s slowing your team down or what you&apos;re trying to
            build. No pitch deck required—just a clear conversation about the
            next step.
          </p>

          {/* Travelling Particle Swarm Destination Slot ("better.") */}
          <div
            className="swarm-slot"
            id="contact-particle-slot"
            data-word="better."
            aria-hidden="true"
            style={{
              height: "150px",
              maxWidth: "420px",
              marginTop: "20px",
            }}
          />

          <p className="contact-note">
            Every engagement starts with understanding your workflow before a
            single line of production code is written.
          </p>
        </div>

        <ContactForm interest={interest} onInterestChange={onInterestChange} />
      </div>
    </section>
  );
}