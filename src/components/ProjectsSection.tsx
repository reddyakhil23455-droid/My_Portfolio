import { Fragment, useState } from 'react';
import { ArrowRight, ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolioData';

export function ProjectsSection() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const activeProject: ProjectCaseStudy =
    PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Featured Projects &amp; Case Studies</p>
          <h2 className="section-title">Engineering Work</h2>
          <p className="section-subtitle">
            Each project below documents the problem, architecture, implementation details, and real engineering challenges solved.
          </p>
        </div>

        {/* Featured Overview Grid */}
        <div className="grid-3" style={{ marginBottom: 40 }}>
          {PROJECTS.map((project) => {
            const isSelected = project.id === activeId;
            return (
              <article
                key={project.id}
                className="card card-interactive"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderColor: isSelected ? 'var(--accent)' : undefined,
                }}
              >
                <div>
                  <div style={{ marginBottom: 12 }}>
                    <span className="badge">{project.contextBadge}</span>
                  </div>

                  <h3 style={{ margin: '0 0 8px', fontSize: '1.12rem', fontFamily: 'var(--font-display)' }}>
                    {project.title}
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {project.oneLineProblem}
                  </p>

                  <div className="tag-list" style={{ marginBottom: 20 }}>
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1 }}
                    onClick={() => {
                      setActiveId(project.id);
                      document.getElementById('case-study-viewer')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {isSelected ? 'Viewing Case Study' : 'Read Case Study'}
                    <ArrowRight size={15} />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn"
                    aria-label={`${project.title} GitHub`}
                    title="View on GitHub"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Deep Case Study Viewer */}
        <div id="case-study-viewer" className="card" style={{ padding: '28px 26px' }}>
          <div className="case-study-tabs" role="tablist" aria-label="Project case studies">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                id={`tab-${project.id}`}
                type="button"
                role="tab"
                aria-selected={project.id === activeId}
                aria-controls={`panel-${project.id}`}
                className={`tab-btn ${project.id === activeId ? 'active' : ''}`}
                onClick={() => setActiveId(project.id)}
              >
                {project.title}
              </button>
            ))}
          </div>

          <div
            id={`panel-${activeProject.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeProject.id}`}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 16,
                paddingBottom: 20,
                marginBottom: 24,
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <span className="badge" style={{ marginBottom: 10 }}>
                  {activeProject.category} • {activeProject.contextBadge}
                </span>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
                  {activeProject.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '68ch' }}>
                  {activeProject.oneLineProblem}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} />
                  View on GitHub
                  <ExternalLink size={14} />
                </a>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {activeProject.repoNote}
                </span>
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="grid-2" style={{ marginBottom: 26 }}>
              <div className="arch-box">
                <div className="arch-box-label">Problem</div>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {activeProject.problem}
                </p>
              </div>
              <div className="arch-box">
                <div className="arch-box-label">Solution</div>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {activeProject.solution}
                </p>
              </div>
            </div>

            {/* Architecture */}
            <div style={{ marginBottom: 26 }}>
              <h4
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  margin: '0 0 12px',
                  fontSize: '1rem',
                  fontFamily: 'var(--font-display)',
                }}
              >
                <Layers size={17} color="var(--accent)" />
                System Architecture
              </h4>
              <div className="arch-pipeline">
                {activeProject.architecture.map((layer, index) => (
                  <Fragment key={layer.layer}>
                    <div className="arch-box">
                      <div className="arch-box-label">{layer.layer}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{layer.detail}</div>
                    </div>
                    {index < activeProject.architecture.length - 1 && (
                      <div className="arch-connector" aria-hidden="true">
                        →
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div style={{ marginBottom: 26 }}>
              <h4 style={{ margin: '0 0 12px', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
                Key Features
              </h4>
              <div className="grid-3">
                {activeProject.keyFeatures.map((feat) => (
                  <div key={feat.title} className="arch-box">
                    <div style={{ fontWeight: 600, marginBottom: 4, color: 'var(--text-primary)' }}>
                      {feat.title}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{feat.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Engineering Work & Challenges */}
            <div className="grid-2" style={{ marginBottom: 24 }}>
              <div className="arch-box">
                <h4 style={{ margin: '0 0 10px', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
                  Key Engineering Work
                </h4>
                <ul className="list-clean">
                  {activeProject.keyEngineeringWork.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="arch-box">
                <h4 style={{ margin: '0 0 10px', fontSize: '1rem', fontFamily: 'var(--font-display)' }}>
                  Engineering Challenges
                </h4>
                <ul className="list-clean">
                  {activeProject.challenges.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Outcome & Tech */}
            <div
              style={{
                padding: '16px 18px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                display: 'grid',
                gap: 12,
              }}
            >
              <div>
                <span className="arch-box-label" style={{ display: 'block', marginBottom: 4 }}>
                  Outcome
                </span>
                <span style={{ color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                  {activeProject.outcome}
                </span>
              </div>
              <div className="tag-list">
                {activeProject.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
