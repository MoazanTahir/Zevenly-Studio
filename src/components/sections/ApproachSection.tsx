export function ApproachSection() {
  return (
    <section className="journey" id="journey">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">How we work with you</p>
            <h2>
              A clear path,
              <br />
              <em>
                <span className="ink-underline">together.</span>
              </em>
            </h2>
          </div>
          <p>One team, from the first conversation to the work that happens after launch.</p>
          <div
            className="swarm-slot journey-particles"
            id="journey-particle-slot"
            data-word="build."
            aria-hidden="true"
          />
        </div>

        <div className="journey-grid">
          <article data-reveal>
            <div className="step-line">
              <span className="count-num" data-target="1" data-pad="2">01</span>
            </div>
            <h3>
              Understand
              <br />
              your work.
            </h3>
            <p>
              We start with the people and processes behind the problem. We ask,
              listen, and map what matters.
            </p>
            <dl>
              <dt>Together</dt>
              <dd>Map the workflow. Find the friction.</dd>
              <dt>You leave with</dt>
              <dd>A ranked plan and a clear first step.</dd>
            </dl>
          </article>

          <article data-reveal>
            <div className="step-line">
              <span className="count-num" data-target="2" data-pad="2">02</span>
            </div>
            <h3>
              Build around
              <br />
              your team.
            </h3>
            <p>
              You see working software early. We design, test and refine it with
              the people who will actually use it.
            </p>
            <dl>
              <dt>Together</dt>
              <dd>Review a prototype. Refine the details.</dd>
              <dt>You leave with</dt>
              <dd>A tested system, connected to your work.</dd>
            </dl>
          </article>

          <article data-reveal>
            <div className="step-line">
              <span className="count-num" data-target="3" data-pad="2">03</span>
            </div>
            <h3>
              Make it part
              <br />
              of the day.
            </h3>
            <p>
              Launch is a beginning. We help your team settle in, understand the
              system, and take ownership.
            </p>
            <dl>
              <dt>Together</dt>
              <dd>Train the team. Review real usage.</dd>
              <dt>You leave with</dt>
              <dd>Documentation, confidence and ownership.</dd>
            </dl>
          </article>
        </div>

        <div className="journey-note">
          <span className="status-dot" /> Clear scope. Regular conversations. No black box.
        </div>
      </div>
    </section>
  );
}