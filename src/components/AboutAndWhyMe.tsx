import { ABOUT_TEXT, HOW_I_THINK_STEPS, WHY_ME_PILLARS } from '../data/portfolioData';

export function AboutAndWhyMe() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">About &amp; Engineering Mindset</p>
          <h2 className="section-title">I don&apos;t just list technologies. I build projects with them.</h2>
        </div>

        <div className="grid-2" style={{ marginBottom: 48 }}>
          <div className="card">
            <h3 style={{ marginTop: 0, fontFamily: 'var(--font-display)' }}>Background</h3>
            <div style={{ display: 'grid', gap: 14, color: 'var(--text-secondary)' }}>
              {ABOUT_TEXT.map((paragraph, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            {WHY_ME_PILLARS.map((pillar) => (
              <div key={pillar.key} className="card card-interactive" style={{ padding: 18 }}>
                <span className="badge" style={{ marginBottom: 10 }}>
                  {pillar.key}
                </span>
                <h3 style={{ margin: '0 0 8px', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
                  {pillar.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="section-eyebrow">How I Approach Problems</p>
          <h3 style={{ margin: '0 0 20px', fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
            Engineering Workflow
          </h3>
          <div className="grid-3">
            {HOW_I_THINK_STEPS.map((item) => (
              <div key={item.step} className="card card-interactive" style={{ padding: 18 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: 'var(--accent)',
                    marginBottom: 6,
                  }}
                >
                  STEP {item.step}
                </div>
                <h4 style={{ margin: '0 0 6px', fontSize: '1.05rem', fontFamily: 'var(--font-display)' }}>
                  {item.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
