import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { profile, projects } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

export default function Hero({ darkMode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  return (
    <section id="top" className="relative overflow-hidden py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-7">
            <div
              className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                darkMode
                  ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                  : 'border-cyan-600/30 bg-cyan-50 text-cyan-800'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                {profile.name}
              </span>
              .
            </h1>

            <p
              className={`mt-3 font-display text-xl font-semibold sm:text-2xl ${
                darkMode ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              {profile.headline}
            </p>

            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {profile.subheadline}
            </p>

            <div
              className={`mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                Springer LNNS Accepted Author
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={profile.resume.file}
                download={profile.resume.filename}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  darkMode
                    ? 'border-slate-700 bg-slate-900/80 text-slate-100 hover:border-cyan-500/50 hover:bg-slate-800'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-cyan-600 hover:bg-slate-50'
                }`}
              >
                <Download className="h-4 w-4 text-cyan-400" />
                {profile.resume.label}
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className={`rounded-xl border p-3 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className={`rounded-xl border p-3 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className={`rounded-xl border p-3 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT SNAPSHOT */}
          <div
            style={{ animationDelay: '90ms' }}
            className="animate-fade-up lg:col-span-5"
          >
            <div
              className={`overflow-hidden rounded-2xl border shadow-xl ${
                darkMode
                  ? 'border-slate-800 bg-slate-900/90 shadow-slate-950/50'
                  : 'border-slate-200 bg-white shadow-slate-200/70'
              }`}
            >
              <div
                className={`flex items-center justify-between border-b px-4 py-3 ${
                  darkMode ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400">
                    PROJECT SNAPSHOT
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {activeProject.order} / 0{projects.length}
                </span>
              </div>

              <div
                className={`flex gap-1.5 overflow-x-auto border-b px-3 py-2 ${
                  darkMode ? 'border-slate-800 bg-slate-950/30' : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                {projects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      activeIndex === idx
                        ? 'bg-cyan-500/20 text-cyan-400 ring-1 ring-cyan-500/40'
                        : darkMode
                        ? 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        : 'text-slate-600 hover:bg-slate-200/60'
                    }`}
                  >
                    {proj.shortTitle}
                  </button>
                ))}
              </div>

              <div key={activeProject.id} className="animate-snapshot-swap space-y-4 p-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    {activeProject.badge}
                  </span>
                  <h2 className="mt-1 font-display text-lg font-bold leading-snug">
                    {activeProject.title}
                  </h2>
                </div>

                <ProjectVisual
                  type={activeProject.previewType}
                  darkMode={darkMode}
                  compact
                />

                <div className="grid grid-cols-3 gap-2">
                  {activeProject.metrics.slice(0, 3).map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-xl border px-2.5 py-2 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-950/70'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="truncate font-mono text-xs font-semibold text-cyan-400">
                        {m.value}
                      </div>
                      <div
                        className={`truncate text-[10px] ${
                          darkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                        darkMode
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/40 pt-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                  >
                    View Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>

                  {activeProject.github ? (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        darkMode
                          ? 'text-slate-400 hover:text-cyan-300'
                          : 'text-slate-600 hover:text-cyan-700'
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Lock className="h-3 w-3" />
                      Private Repo
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {profile.highlights.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 60}>
              <div
                className={`h-full rounded-2xl border p-4 transition duration-200 hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-slate-800/90 bg-slate-900/50 hover:border-slate-700'
                    : 'border-slate-200 bg-white/90 hover:border-slate-300'
                }`}
              >
                <div className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  {item.label}
                </div>
                <div className="mt-1 font-display text-2xl font-bold">{item.value}</div>
                <div
                  className={`mt-0.5 text-xs ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {item.detail}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
