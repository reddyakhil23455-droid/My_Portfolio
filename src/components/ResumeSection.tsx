import { useEffect } from 'react';
import { Download, Eye, Printer, X } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeSectionProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onDownloadResume: () => void;
}

export function ResumeSection({
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onDownloadResume,
}: ResumeSectionProps) {
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen, onCloseModal]);

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="card" style={{ padding: '28px 24px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <p className="section-eyebrow">Resume</p>
              <h2 className="section-title" style={{ marginBottom: 8 }}>
                Ready for Technical Interviews
              </h2>
              <p className="section-subtitle">
                View my complete resume directly in the browser or download a clean copy for your hiring pipeline.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" onClick={onOpenModal} className="btn btn-secondary">
                <Eye size={17} />
                View Resume
              </button>
              <button type="button" onClick={onDownloadResume} className="btn btn-primary">
                <Download size={17} />
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onCloseModal}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              className="no-print"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 16,
                marginBottom: 20,
                borderBottom: '1px solid var(--border-subtle)',
                gap: 12,
              }}
            >
              <h3 id="resume-modal-title" style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
                Resume — {PROFILE.name}
              </h3>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={() => window.print()} className="btn btn-ghost">
                  <Printer size={16} />
                  Print / Save PDF
                </button>
                <button type="button" onClick={onDownloadResume} className="btn btn-primary">
                  <Download size={16} />
                  Download
                </button>
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="icon-btn"
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 18, fontSize: '0.92rem' }}>
              <header>
                <h2 style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)' }}>
                  {PROFILE.name.toUpperCase()}
                </h2>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                  {PROFILE.phone} • {PROFILE.email} • Tadepalligudem, India
                </p>
              </header>

              <div>
                <h4 style={{ margin: '0 0 6px', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  EDUCATION
                </h4>
                <p style={{ margin: '0 0 4px' }}>
                  <strong>{PROFILE.education.degree}</strong> — {PROFILE.education.college} ({PROFILE.education.duration}) | CGPA: {PROFILE.education.cgpa}
                </p>
                <p style={{ margin: '0 0 4px', color: 'var(--text-secondary)' }}>{PROFILE.education.intermediate}</p>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{PROFILE.education.school}</p>
              </div>

              <div>
                <h4 style={{ margin: '0 0 6px', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  TECHNICAL SKILLS
                </h4>
                <div style={{ display: 'grid', gap: 4 }}>
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.category} style={{ margin: 0 }}>
                      <strong>{cat.category}:</strong> {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 6px', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  EXPERIENCE &amp; PROJECTS
                </h4>
                <div style={{ display: 'grid', gap: 10 }}>
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <strong>{proj.title}</strong> ({proj.contextBadge}) —{' '}
                      <span style={{ color: 'var(--text-muted)' }}>{proj.technologies.join(', ')}</span>
                      <ul className="list-clean" style={{ marginTop: 4 }}>
                        {proj.keyEngineeringWork.map((w, idx) => (
                          <li key={idx}>{w}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ margin: '0 0 6px', color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  CERTIFICATIONS
                </h4>
                <ul className="list-clean">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>
                      <strong>{c.title}</strong> — {c.issuer} ({c.date})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
