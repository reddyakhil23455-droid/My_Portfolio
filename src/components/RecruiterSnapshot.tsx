import { Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE, RECRUITER_SNAPSHOT } from '../data/portfolioData';

interface RecruiterSnapshotProps {
  onDownloadResume: () => void;
  onViewResume: () => void;
}

export function RecruiterSnapshot({ onDownloadResume, onViewResume }: RecruiterSnapshotProps) {
  return (
    <section id="recruiter-snapshot" aria-label="Recruiter 20-second snapshot" className="snapshot-section">
      <div className="container">
        <div className="snapshot-box">
          <div className="snapshot-top">
            <div>
              <p className="section-eyebrow" style={{ marginBottom: 4 }}>
                Recruiter Snapshot
              </p>
              <h2 style={{ margin: 0, fontSize: '1.15rem', fontFamily: 'var(--font-display)' }}>
                20-Second Candidate Overview
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" onClick={onViewResume} className="btn btn-ghost">
                <FileText size={16} />
                View Resume
              </button>
              <button type="button" onClick={onDownloadResume} className="btn btn-secondary">
                <Download size={16} />
                Resume
              </button>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                GitHub <ExternalLink size={14} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                LinkedIn <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="snapshot-grid">
            {RECRUITER_SNAPSHOT.map((item) => (
              <div key={item.label} className="snapshot-cell">
                <div className="snapshot-label">{item.label}</div>
                <div className="snapshot-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
