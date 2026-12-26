import { useEffect, useState } from 'react';
import { AboutAndWhyMe } from './components/AboutAndWhyMe';
import { ContactSection } from './components/ContactSection';
import { CurrentlyBuilding } from './components/CurrentlyBuilding';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneyAndCertifications } from './components/JourneyAndCertifications';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { RecruiterSnapshot } from './components/RecruiterSnapshot';
import { ResumeSection } from './components/ResumeSection';
import { SkillsAndProof } from './components/SkillsAndProof';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILL_CATEGORIES } from './data/portfolioData';

function generateResumeText(): string {
  const skillsBlock = SKILL_CATEGORIES.map((s) => `${s.category}: ${s.items.join(', ')}`).join('\n');
  const projectsBlock = PROJECTS.map(
    (p) =>
      `- ${p.title} (${p.contextBadge})\n  Technologies: ${p.technologies.join(', ')}\n${p.keyEngineeringWork.map((w) => `  * ${w}`).join('\n')}`
  ).join('\n\n');
  const certsBlock = CERTIFICATIONS.map((c) => `- ${c.title} | ${c.issuer} (${c.date})`).join('\n');

  return `${PROFILE.name.toUpperCase()}
${PROFILE.phone} | ${PROFILE.email}
LinkedIn: ${PROFILE.links.linkedin}
GitHub: ${PROFILE.links.github}
GeeksforGeeks: ${PROFILE.links.geeksforgeeks}
HackerRank: ${PROFILE.links.hackerrank}

EDUCATION
- ${PROFILE.education.degree} — ${PROFILE.education.college} (${PROFILE.education.duration}) | CGPA: ${PROFILE.education.cgpa}
- ${PROFILE.education.intermediate}
- ${PROFILE.education.school}

TECHNICAL SKILLS
${skillsBlock}

PROJECTS & EXPERIENCE
${projectsBlock}

CERTIFICATIONS
${certsBlock}
`;
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleDownloadResume = () => {
    const content = generateResumeText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Reddy_Akhil_Pavan_Kumar_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero onDownloadResume={handleDownloadResume} />
        <RecruiterSnapshot
          onDownloadResume={handleDownloadResume}
          onViewResume={() => setResumeModalOpen(true)}
        />
        <AboutAndWhyMe />
        <SkillsAndProof />
        <ProjectsSection />
        <JourneyAndCertifications />
        <CurrentlyBuilding />
        <ResumeSection
          isModalOpen={resumeModalOpen}
          onOpenModal={() => setResumeModalOpen(true)}
          onCloseModal={() => setResumeModalOpen(false)}
          onDownloadResume={handleDownloadResume}
        />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
