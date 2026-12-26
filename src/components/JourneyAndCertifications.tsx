import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, JOURNEY_TIMELINE } from '../data/portfolioData';

export function JourneyAndCertifications() {
  return (
    <>
      <section id="journey" className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Engineering Journey</p>
            <h2 className="section-title">Education, Training &amp; Milestones</h2>
            <p className="section-subtitle">
              A chronological record of academic foundations, verified coursework, projects, and internship training.
            </p>
          </div>

          <div className="timeline">
            {JOURNEY_TIMELINE.map((item) => (
              <div key={item.title} className="timeline-item">
                <div>
                  <div className="timeline-period">{item.period}</div>
                  <span className="badge" style={{ marginTop: 6 }}>
                    {item.type}
                  </span>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.08rem', fontFamily: 'var(--font-display)' }}>
                    {item.title}
                  </h3>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                    {item.organization}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Verified Credentials</p>
            <h2 className="section-title">Certifications</h2>
            <p className="section-subtitle">
              Completed courses, skill assessments, and internship certifications with verification details.
            </p>
          </div>

          <div className="grid-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="card card-interactive"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--accent)',
                      marginBottom: 8,
                    }}
                  >
                    <Award size={15} />
                    {cert.issuer}
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.04rem', fontFamily: 'var(--font-display)' }}>
                    {cert.title}
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {cert.focus}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: 12,
                  }}
                >
                  <div>
                    <span>{cert.date}</span>
                    {cert.credentialId && <span> • ID: {cert.credentialId}</span>}
                  </div>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link"
                      style={{ color: 'var(--accent)' }}
                    >
                      Verify <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
