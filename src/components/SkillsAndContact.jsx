import { useState } from 'react';
import {
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  Layout,
  Linkedin,
  Mail,
  Send,
  Server,
  Sparkles,
} from 'lucide-react';
import { profile, skillCategories } from '../data/portfolioData';
import Reveal from './Reveal';

const iconMap = {
  Code2,
  BrainCircuit,
  Server,
  Layout,
  Database,
  Sparkles,
};

export default function SkillsAndContact({ darkMode }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('Opportunity for Zaid Khan');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const body = `${message}\n\n— ${senderName || 'Visitor from Portfolio'}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <>
      {/* Skills Matrix */}
      <section
        id="skills"
        className={`border-t py-16 sm:py-20 ${
          darkMode
            ? 'border-slate-800/80 bg-slate-900/30'
            : 'border-slate-200 bg-slate-50/70'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
            <Code2 className="h-4 w-4" />
            Technical Stack
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Skills &amp; Engineering Tools
          </h2>
          <p
            className={`mt-2 max-w-2xl text-sm sm:text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Core technologies used across full-stack business software, FastAPI backends,
            machine learning models, and vector retrieval pipelines.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, idx) => {
              const Icon = iconMap[cat.icon] || Code2;
              return (
                <Reveal key={cat.title} delay={idx * 55}>
                <div
                  className={`h-full rounded-2xl border p-6 transition duration-200 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900/80 hover:border-cyan-500/30'
                      : 'border-slate-200 bg-white hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg px-2.5 py-1 font-mono text-xs ${
                          darkMode
                            ? 'border border-slate-800 bg-slate-950/70 text-slate-200'
                            : 'border border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Resume Section */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                <Mail className="h-4 w-4" />
                Get In Touch
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s Connect
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed sm:text-base ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Open to Software Developer, Full-Stack, and Applied AI opportunities.
                Reach out directly via email or LinkedIn.
              </p>

              <div className="mt-6 space-y-3">
                <div
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3.5 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900/60'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {profile.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      darkMode
                        ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900 text-slate-200 hover:border-cyan-500/40'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-cyan-500/40'
                  }`}
                >
                  <Linkedin className="h-4 w-4 text-cyan-400" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900 text-slate-200 hover:border-cyan-500/40'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-cyan-500/40'
                  }`}
                >
                  <Github className="h-4 w-4 text-cyan-400" />
                  GitHub
                </a>
                <a
                  href={profile.resume.file}
                  download={profile.resume.filename}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    darkMode
                      ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20'
                      : 'border-cyan-600/30 bg-cyan-50 text-cyan-800 hover:bg-cyan-100'
                  }`}
                >
                  <Download className="h-4 w-4" />
                  {profile.resume.label}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleMailtoSubmit}
                className={`rounded-2xl border p-6 sm:p-8 ${
                  darkMode
                    ? 'border-slate-800 bg-slate-900/70'
                    : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <h3 className="font-display text-xl font-bold">Quick Email Draft</h3>
                <p
                  className={`mt-1 text-xs ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  Opens your default email client addressed to {profile.email}.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-cyan-400 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-950 text-slate-100 placeholder:text-slate-500'
                          : 'border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-cyan-400 ${
                        darkMode
                          ? 'border-slate-800 bg-slate-950 text-slate-100'
                          : 'border-slate-300 bg-slate-50 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Zaid, we'd love to discuss an engineering opportunity..."
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-cyan-400 ${
                      darkMode
                        ? 'border-slate-800 bg-slate-950 text-slate-100 placeholder:text-slate-500'
                        : 'border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Send className="h-4 w-4" />
                  Open Email Draft
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
