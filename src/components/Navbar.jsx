import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navLinks = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('projects');

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        darkMode
          ? 'border-slate-800/80 bg-slate-950/85 text-slate-100'
          : 'border-slate-200 bg-white/90 text-slate-900'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 font-display text-sm font-bold text-white shadow-sm shadow-cyan-500/20">
            {profile.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-semibold tracking-tight">
              {profile.name}
            </span>
            <span
              className={`block font-mono text-[11px] ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {profile.headline}
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? darkMode
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'bg-cyan-50 text-cyan-700'
                    : darkMode
                    ? 'text-slate-300 hover:bg-slate-800/70 hover:text-cyan-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-cyan-700'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`rounded-lg border p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.resume.file}
            download={profile.resume.filename}
            className="hidden items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`rounded-lg border p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-slate-300'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`border-t px-4 py-3 md:hidden ${
            darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-cyan-500/15 text-cyan-400'
                    : darkMode
                    ? 'text-slate-300 hover:bg-slate-900 hover:text-cyan-300'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resume.file}
              download={profile.resume.filename}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-between rounded-lg bg-cyan-500 px-3 py-2 text-xs font-semibold text-slate-950"
            >
              <span>{profile.resume.label}</span>
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
