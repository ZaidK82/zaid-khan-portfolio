import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ResearchAndExperience from './components/ResearchAndExperience';
import SkillsAndContact from './components/SkillsAndContact';
import { profile } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode
          ? 'bg-slate-950 text-slate-100'
          : 'light-mode bg-slate-50 text-slate-900'
      }`}
    >
      <div className="bg-grid-pattern min-h-screen">
        <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
        <main>
          <Hero darkMode={darkMode} />
          <Projects darkMode={darkMode} />
          <ResearchAndExperience darkMode={darkMode} />
          <SkillsAndContact darkMode={darkMode} />
        </main>
        <footer
          className={`border-t py-8 text-center text-xs ${
            darkMode
              ? 'border-slate-800/80 text-slate-500'
              : 'border-slate-200 text-slate-500'
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            &copy; {new Date().getFullYear()} {profile.name} &bull; Built with React, Vite
            &amp; Tailwind CSS.
          </div>
        </footer>
      </div>
    </div>
  );
}
