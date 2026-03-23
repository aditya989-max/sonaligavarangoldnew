import { getState } from "../store.js";

export async function landingPage() {
  const s = getState();
  const name = s.user?.name?.trim();

  return `
    <div class="stack">
      <section class="landingHero card" data-reveal>
        <div class="card__pad landingHero__pad">
          <div class="landingHero__glow" aria-hidden="true"></div>
          <div class="landingHero__grid">
            <div class="landingHero__content" data-reveal>
              <div class="row">
                <span class="badge badge--ok">Career accelerator</span>
                <span class="badge">30/60/90-day structure</span>
              </div>
              <h1 class="landingHero__title">Become job-ready with a clear daily system.</h1>
              <p class="landingHero__subtitle">
                Build momentum with guided daily tasks, milestone checkpoints, and one place to track your interview readiness.
              </p>
              <div class="landingHero__cta row">
                <a class="btn btn--primary" href="#/onboarding">Build my roadmap</a>
                <a class="btn btn--secondary" href="#/pricing">See 30/60/90 plans</a>
                <a class="btn btn--ghost" href="#/dashboard">${
                  name
                    ? `Continue as ${escapeHtml(name)}`
                    : "View demo dashboard"
                }</a>
              </div>
              <div class="landingHero__trust row">
                <span class="landingDot" aria-hidden="true"></span>
                <span>Friendly guidance, practical milestones, and visible progress every day.</span>
              </div>
            </div>

            <div class="landingHero__panel" data-tilt data-reveal>
              <div class="landingMini">
                <div class="landingMini__label">Today’s focus</div>
                <div class="landingMini__title">Portfolio + interview prep</div>
                <div class="landingMini__meta">2.5h plan • 4 tasks • 1 checkpoint</div>
              </div>
              <div class="landingStats">
                <div class="landingStats__item">
                  <div class="landingStats__label">Consistency</div>
                  <div class="landingStats__value">92%</div>
                </div>
                <div class="landingStats__item">
                  <div class="landingStats__label">Milestones</div>
                  <div class="landingStats__value">18/22</div>
                </div>
                <div class="landingStats__item">
                  <div class="landingStats__label">Readiness</div>
                  <div class="landingStats__value">Strong</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="grid3 landingValueRow">
        <article class="kpi landingValue" data-reveal>
          <div class="kpi__label">Daily plan</div>
          <div class="kpi__value">Focused small steps</div>
          <div class="field__help">Actionable tasks with time blocks and resources.</div>
        </article>
        <article class="kpi landingValue" data-reveal>
          <div class="kpi__label">Roadmap</div>
          <div class="kpi__value">Clear career milestones</div>
          <div class="field__help">Foundations → projects → interview confidence.</div>
        </article>
        <article class="kpi landingValue" data-reveal>
          <div class="kpi__label">Job readiness</div>
          <div class="kpi__value">Track your full journey</div>
          <div class="field__help">Resume, portfolio, mock interviews, applications.</div>
        </article>
      </section>

      <div class="grid2">
        <div class="card" data-reveal>
          <div class="card__pad">
            <h2 class="card__title">How it works</h2>
            <div class="checklist">
              ${[
                [
                  "Answer 2-minute onboarding",
                  "Goal role, level, and study time.",
                ],
                [
                  "Choose a 30/60/90-day sprint",
                  "One short commitment. Clear finish line.",
                ],
                [
                  "Follow your daily plan",
                  "Stay consistent with focused tasks.",
                ],
                [
                  "Track job readiness",
                  "Resume, projects, mocks, and applications.",
                ],
              ]
                .map(
                  ([t, m]) => `
                  <div class="checkItem" data-reveal>
                    <input type="checkbox" checked disabled aria-hidden="true" />
                    <div>
                      <div class="checkItem__title">${escapeHtml(t)}</div>
                      <div class="checkItem__meta">${escapeHtml(m)}</div>
                    </div>
                  </div>
                `,
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="card" data-reveal>
          <div class="card__pad">
            <h2 class="card__title">Try it like a student</h2>
            <p class="card__subtitle">
              Explore the app UI with demo data and reset in one click.
            </p>
            <div class="divider"></div>
            <div class="row">
              <a class="btn btn--primary" href="#/daily">Open today’s plan</a>
              <button class="btn btn--ghost" type="button" data-click="resetDemo">Reset demo</button>
            </div>
            <div class="divider"></div>
            <span class="badge badge--warn">Payment UI only</span>
            <span class="badge">No backend required</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
