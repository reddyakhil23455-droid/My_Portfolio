import { ArrowDownRight, Award, Briefcase, Code2, Download, Github, GraduationCap, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
}

const HERO_HIGHLIGHTS = [
  {
    icon: Code2,
    label: 'Core Stack',
    value: 'Java, Spring Boot, MySQL',
    sub: 'REST APIs, JDBC & React',
  },
  {
    icon: Briefcase,
    label: 'Internship',
    value: 'Infosys Springboard 7.0',
    sub: '3-Month Java Full Stack (2026)',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech CSE (2023–2027)',
    sub: 'CGPA 7.24 • Sri Vasavi Engg. College',
  },
  {
    icon: Award,
    label: 'Credentials',
    value: '5 Verified Certificates',
    sub: 'HackerRank, CodeChef, Google, GFG',
  },
];

export function Hero({ onDownloadResume }: HeroProps) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-centered">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>B.Tech CSE &apos;27 • Open to Software / Java Backend Roles</span>
          </div>

          <h1 className="hero-name">{PROFILE.name}</h1>
          <p className="hero-headline">{PROFILE.headline}</p>
          <p className="hero-copy">
            {PROFILE.positioning} {PROFILE.subPositioning}
          </p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              View My Work
              <ArrowDownRight size={17} />
            </a>
            <button type="button" onClick={onDownloadResume} className="btn btn-secondary">
              <Download size={17} />
              Download Resume
            </button>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s Connect
            </a>
          </div>

          <div className="hero-links" aria-label="Professional links">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-link">
              <Mail size={16} />
              {PROFILE.email}
            </a>
          </div>
        </div>

        <div className="hero-highlights" aria-label="Key candidate highlights">
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="hero-highlight-card">
                <div className="hero-highlight-top">
                  <Icon size={16} color="var(--accent)" />
                  <span>{item.label}</span>
                </div>
                <div className="hero-highlight-value">{item.value}</div>
                <div className="hero-highlight-sub">{item.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
