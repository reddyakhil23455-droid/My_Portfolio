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
    const link = document.createElement('a');
    link.href = '/Reddy_Akhil_Pavan_Kumar_Resume.pdf';
    link.download = 'Reddy_Akhil_Pavan_Kumar_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
