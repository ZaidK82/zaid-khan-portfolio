import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Github,
  Layers,
  Lock,
  X,
} from 'lucide-react';
import { additionalProjects, projects } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

const categories = ['All', 'AI / ML', 'Backend & Full-Stack', 'Research'];

export default function Projects({ darkMode }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModal, setActiveModal] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category.includes(selectedCategory));

  useEffect(() => {
    if (!activeModal) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeModal]);

  const openModal = (project, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActiveModal(project);
  };

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <FolderGit2 className="h-4 w-4" />
              Featured Engineering Work
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Production Systems &amp; AI Projects
            </h2>
            <p
              className={`mt-2 max-w-2xl text-sm sm:text-base ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Ordered from real-world business software and full-stack platforms to applied
              machine learning research and generative AI.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950 shadow-sm shadow-cyan-500/20'
                    : darkMode
                    ? 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <article
                className={`group flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-slate-800 bg-slate-900/60 hover:border-cyan-500/40 hover:bg-slate-900'
                    : 'border-slate-200 bg-white hover:border-cyan-500/50 hover:shadow-lg'
                }`}
              >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {project.order}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        project.id === 'billing-software'
                          ? darkMode
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                            : 'border-emerald-600/30 bg-emerald-50 text-emerald-800'
                          : darkMode
                          ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                          : 'border-cyan-600/30 bg-cyan-50 text-cyan-800'
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition ${
                        darkMode
                          ? 'text-slate-400 hover:text-cyan-300'
                          : 'text-slate-600 hover:text-cyan-700'
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] ${
                        darkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      <Lock className="h-3 w-3" />
                      Private Repo
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-snug">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-400">{project.subtitle}</p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {project.summary}
                </p>

                <div className="mt-5">
                  <ProjectVisual type={project.previewType} darkMode={darkMode} compact />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className={`rounded-xl border px-3 py-2 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-950/70'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="truncate font-mono text-xs font-semibold text-cyan-400">
                        {metric.value}
                      </div>
                      <div
                        className={`truncate text-[11px] ${
                          darkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                        darkMode
                          ? 'bg-slate-800/80 text-slate-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/40 pt-4">
                  <button
                    type="button"
                    onClick={(e) => openModal(project, e.currentTarget)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      darkMode
                        ? 'text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300'
                        : 'text-cyan-700 hover:bg-cyan-50 hover:text-cyan-600'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Architecture &amp; Highlights
                  </button>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>

        {/* Lightweight Additional Projects List */}
        <Reveal delay={120}>
        <div
          className={`mt-10 rounded-2xl border p-6 ${
            darkMode
              ? 'border-slate-800/90 bg-slate-900/40'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold">
              Additional Engineering Projects
            </h3>
            <span className="font-mono text-xs text-cyan-400">
              Backend APIs &amp; AI Security
            </span>
          </div>
          <div className="mt-4 divide-y divide-slate-800/40">
            {additionalProjects.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-3 py-4 first:pt-1 last:pb-0 md:flex-row md:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display text-base font-semibold">
                      {item.title}
                    </span>
                    <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                      {item.highlight}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-sm ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 md:max-w-xs md:justify-end">
                  {item.tech.map((t) => (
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
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>

      {/* Accessible Project Detail Modal */}
      {activeModal && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={(e) => e.stopPropagation()}
            className={`animate-modal-in max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 shadow-2xl ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-slate-100'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-medium text-cyan-400">
                  {activeModal.order} · {activeModal.badge}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-1 font-display text-2xl font-bold"
                >
                  {activeModal.title}
                </h3>
                <p
                  className={`text-sm ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {activeModal.subtitle}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close project details"
                className={`rounded-lg p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectVisual type={activeModal.previewType} darkMode={darkMode} />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {activeModal.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`rounded-xl border p-3 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-950/70'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="font-mono text-xs sm:text-sm font-bold text-cyan-400">
                    {metric.value}
                  </div>
                  <div
                    className={`text-[11px] ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* 5 Structured Subsections */}
            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  1. Problem Statement
                </h4>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {activeModal.modalDetails.problemStatement}
                </p>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  2. Technical Architecture
                </h4>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {activeModal.modalDetails.technicalArchitecture}
                </p>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  3. Key Implementation Decisions
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeModal.modalDetails.implementationDecisions.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        darkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  4. Results &amp; Testing
                </h4>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {activeModal.modalDetails.resultsAndTesting}
                </p>
              </div>

              <div className="border-t border-slate-800/40 pt-4">
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  5. GitHub / Repository Status
                </h4>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  {activeModal.github ? (
                    <a
                      href={activeModal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      <Github className="h-4 w-4" />
                      View Repository on GitHub
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs ${
                        darkMode
                          ? 'border-slate-700 bg-slate-950 text-slate-300'
                          : 'border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Lock className="h-3.5 w-3.5 text-amber-400" />
                      {activeModal.repoStatus}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
