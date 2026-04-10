import React from 'react';
import { useTranslation } from './hooks/useTranslation';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import './styles.css';

const SECTIONS = ['hero', 'work', 'about', 'contact'];

const App: React.FC = () => {
  const { language, t, toggleLanguage } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(SECTIONS);

  return (
    <>
      <Header
        t={t}
        language={language}
        theme={theme}
        toggleLanguage={toggleLanguage}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <main>
        <Hero t={t} language={language} />
        <WorkSection t={t} language={language} />
        <AboutSection t={t} language={language} />
        <ContactSection t={t} />
      </main>

      <Footer t={t} />
    </>
  );
};

export default App;
