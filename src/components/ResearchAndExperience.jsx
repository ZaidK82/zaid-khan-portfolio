import { Award, BookOpen, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import {
  certifications,
  education,
  experience,
  publicationsAndAchievements,
} from '../data/portfolioData';
import Reveal from './Reveal';

export default function ResearchAndExperience({ darkMode }) {
  return (
    <>
      {/* Research, Publications & Honors */}
      <section
        id="research"
        className={`border-y py-16 sm:py-20 ${
          darkMode
            ? 'border-slate-800/80 bg-slate-900/30'
            : 'border-slate-200 bg-slate-50/70'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
            <BookOpen className="h-4 w-4" />
            Research &amp; Recognition
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Publications, Conferences &amp; Honors
          </h2>
          <p
            className={`mt-2 max-w-2xl text-sm sm:text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Research paper accepted for publication in Springer Lecture Notes in Networks and
            Systems (LNNS), alongside conference presentations and academic honors.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {publicationsAndAchievements.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 65}>
              <div
                className={`h-full rounded-2xl border p-6 transition duration-200 hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-slate-800 bg-slate-900/80 hover:border-cyan-500/30'
                    : 'border-slate-200 bg-white hover:border-cyan-500/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                    <Award className="h-3.5 w-3.5" />
                    {item.type}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      darkMode
                        ? 'bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/30'
                        : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-400">{item.venue}</p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {item.description}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience, Education & Certifications (Compact) */}
      <section id="experience" className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Compact Experience + Certifications */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                  <Briefcase className="h-4 w-4" />
                  Internship
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold">Experience</h2>
                <div className="mt-4 space-y-3">
                  {experience.map((exp) => (
                    <div
                      key={exp.organization}
                      className={`rounded-xl border p-4 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-900/60'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-base font-bold">{exp.role}</h3>
                          <p className="text-xs font-medium text-cyan-400">
                            {exp.organization}
                          </p>
                        </div>
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                            darkMode
                              ? 'bg-slate-800 text-slate-300'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5">
                        {exp.bullets.map((b) => (
                          <li
                            key={b}
                            className={`text-xs leading-relaxed ${
                              darkMode ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                  <ShieldCheck className="h-4 w-4" />
                  Certifications
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-900/60'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <span className="font-display text-xs font-semibold">
                        {cert.title}
                      </span>
                      <span className="font-mono text-[11px] text-cyan-400">
                        {cert.issuer}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold">
                Academic Background
              </h2>

              <div className="mt-4 space-y-3.5">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className={`rounded-xl border p-5 ${
                      darkMode
                        ? 'border-slate-800 bg-slate-900/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold">{edu.degree}</h3>
                        <p
                          className={`mt-0.5 text-xs sm:text-sm ${
                            darkMode ? 'text-slate-300' : 'text-slate-700'
                          }`}
                        >
                          {edu.institution}
                        </p>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-xs ${
                          darkMode
                            ? 'bg-slate-800 text-slate-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {edu.period}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-400 ring-1 ring-cyan-500/30">
                        {edu.score}
                      </span>
                      {edu.note && (
                        <span
                          className={`text-xs font-medium ${
                            darkMode ? 'text-emerald-300' : 'text-emerald-700'
                          }`}
                        >
                          {edu.note}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
