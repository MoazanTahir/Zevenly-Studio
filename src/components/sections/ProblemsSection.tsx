export function ProblemsSection() {
  return (
    <section className="problems wrap section" id="outcomes">
      <div className="pain-sticky">
        <div data-reveal>
          <p className="eyebrow">Recognise the pattern?</p>
          <h2
            style={{
              fontFamily: "var(--font-space), sans-serif",
              fontSize: "clamp(32px,3.4vw,56px)",
              letterSpacing: "-.04em",
              lineHeight: 1.05,
              margin: "0 0 22px",
            }}
          >
            Good people.
            <br />
            Too much
            <br />
            <em>
              <span className="ink-underline">manual work.</span>
            </em>
          </h2>
          <p className="section-copy">
            Your team shouldn&apos;t have to work around your tools. Your tools should
            work around your team.
          </p>
          <div
            className="swarm-slot pain-particles"
            id="pain-particle-slot"
            data-word="repeat."
            aria-hidden="true"
          />
        </div>

        <div className="problem-glass-shell" id="problem-shell">
          <div className="problem-list" id="problem-list" aria-live="polite">
            <article>
              <span className="index">01</span>
              <div>
                <h3>
                  The same information.
                  <br />
                  Entered twice.
                </h3>
                <p>
                  Connect the systems you already use, so information moves without
                  the copy and paste.
                </p>
              </div>
              <span>↗</span>
            </article>
            <article>
              <span className="index">02</span>
              <div>
                <h3>
                  A promising project.
                  <br />
                  Still not launched.
                </h3>
                <p>
                  Make the next step clear. Build a focused first version, or get an
                  existing project moving again.
                </p>
              </div>
              <span>↗</span>
            </article>
            <article>
              <span className="index">03</span>
              <div>
                <h3>
                  Another AI tool.
                  <br />
                  Almost nobody uses.
                </h3>
                <p>
                  Put useful AI inside real workflows, with human review and a team
                  that knows how to use it.
                </p>
              </div>
              <span>↗</span>
            </article>
          </div>
          <div className="pain-counter" id="pain-counter" aria-hidden="true">
            <span>01 / 03</span>
            <div>
              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}