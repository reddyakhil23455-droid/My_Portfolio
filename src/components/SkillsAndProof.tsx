import { PROOF_NOT_CLAIMS, SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsAndProof() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Proof, Not Claims</p>
          <h2 className="section-title">Technical Skills Backed by Implementation</h2>
          <p className="section-subtitle">
            No arbitrary percentages or progress bars—every core skill maps directly to systems I have built or certifications I have earned.
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: 48 }}>
          {PROOF_NOT_CLAIMS.map((item) => (
            <div key={item.technology} className="card card-interactive">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <h3 style={{ margin: 0, fontSize: '1.08rem', fontFamily: 'var(--font-display)' }}>
                  {item.technology}
                </h3>
                <span className="badge badge-success">Verified</span>
              </div>
              <div className="proof-flow">
                <div className="proof-step">
                  <span className="proof-arrow">→ Used in:</span>
                  <strong style={{ color: 'var(--text-primary)' }}>{item.usedIn}</strong>
                </div>
                <div className="proof-step">
                  <span className="proof-arrow">→ Built:</span>
                  <span>{item.implemented}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <p className="section-eyebrow">Technical Stack</p>
          <h3 style={{ margin: '0 0 20px', fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
            Skills &amp; Core Computer Science
          </h3>

          <div className="grid-3">
            {SKILL_CATEGORIES.map((group) => (
              <div key={group.category} className="card">
                <h4
                  style={{
                    margin: '0 0 14px',
                    fontSize: '0.95rem',
                    fontFamily: 'var(--font-display)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {group.category}
                </h4>
                <div className="tag-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
