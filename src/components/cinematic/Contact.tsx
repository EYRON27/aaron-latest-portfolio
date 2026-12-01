import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, ArrowUpRight, Send, Copy, Check, ArrowUp } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { CONTACT, PERSONAL } from '../../data/portfolio';

const Contact = () => {
  const { ref: headRef, visible: headVisible } = useScrollReveal(0.1);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      className="pt-28 pb-20 border-t border-neutral-200/80 dark:border-white/10 relative z-10 overflow-hidden"
    >
      {/* Finale Golden Horizon Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 75% at 50% 100%, rgba(245,158,11,0.12), transparent 72%)',
        }}
      />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Scene Slate Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`flex flex-wrap items-center justify-between gap-3 pb-8 mb-14 border-b border-neutral-200/80 dark:border-white/10 transition-all duration-700 ${
            headVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] px-2.5 py-1 rounded border border-amber-500/40 bg-amber-500/10 text-amber-500">
              ACT VII // CONTACT
            </span>
            <span className="h-px w-10 bg-amber-500/40" />
          </div>
          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-neutral-500">
            FINAL ACT // CREDITS
          </span>
        </div>

        {/* Main Closing Poster Frame */}
        <div className="rounded-3xl border border-neutral-200 dark:border-white/15 bg-white/75 dark:bg-[#0a0a0f]/88 backdrop-blur-xl p-8 sm:p-12 lg:p-16 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75)] relative overflow-hidden">
          <div
            className="absolute top-0 inset-x-0 h-[2px]"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(245,158,11,0.85), transparent)',
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Monumental Closing Headline & Direct CTA */}
            <div className="lg:col-span-7 space-y-7">
              <h2
                className="m-0 font-extrabold tracking-tight text-neutral-900 dark:text-[#f5f2eb]"
                style={{
                  fontSize: 'clamp(2.6rem, 5.5vw, 4.8rem)',
                  lineHeight: 0.96,
                  letterSpacing: '-0.045em',
                }}
              >
                Let&apos;s work
                <br />
                <span className="font-editorial italic font-normal text-amber-500">
                  together.
                </span>
              </h2>

              <p className="text-neutral-600 dark:text-neutral-300 text-base sm:text-lg leading-[1.8] max-w-xl m-0">
                I&apos;m currently looking for new opportunities. Whether you have a project, an
                internship, or just want to connect — my inbox is open.
              </p>

              {/* Email CTA + One-click Copy */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group inline-flex items-center gap-3 px-7 py-4 rounded-full font-bold text-sm sm:text-base text-neutral-950 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 55%, #d97706 100%)',
                    boxShadow: '0 14px 36px -8px rgba(245,158,11,0.55)',
                  }}
                >
                  <Mail className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  <span>{CONTACT.email}</span>
                  <Send className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                </a>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-full font-mono-tech text-xs font-bold uppercase tracking-wider border border-neutral-300 dark:border-white/15 bg-neutral-100/80 dark:bg-white/[0.04] text-neutral-800 dark:text-neutral-200 hover:border-amber-500/60 hover:text-amber-500 transition-all"
                  style={{ cursor: 'pointer' }}
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Exact Availability Status */}
              <div className="flex items-center gap-3 pt-1">
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inset-0 bg-emerald-500 rounded-full animate-beacon" />
                  <span className="relative w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                </span>
                <span className="text-neutral-500 dark:text-neutral-400 text-sm font-medium">
                  Currently available for opportunities
                </span>
              </div>
            </div>

            {/* Right Cinema Channel Cards + Director Quote */}
            <div className="lg:col-span-5 space-y-3.5">
              {[
                {
                  Icon: Github,
                  label: CONTACT.github.label,
                  value: CONTACT.github.handle,
                  href: CONTACT.github.url,
                  color: '#f59e0b',
                },
                {
                  Icon: Linkedin,
                  label: CONTACT.linkedin.label,
                  value: CONTACT.linkedin.handle,
                  href: CONTACT.linkedin.url,
                  color: '#0ea5e9',
                },
                {
                  Icon: MapPin,
                  label: 'Location',
                  value: PERSONAL.location,
                  href: '#home',
                  color: '#10b981',
                },
              ].map(({ Icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 p-4 rounded-2xl border border-neutral-200 dark:border-white/12 bg-neutral-50/80 dark:bg-white/[0.03] hover:border-amber-500/55 hover:translate-x-1 transition-all duration-300"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${color}18`,
                      border: `1px solid ${color}38`,
                      color,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400">
                      {label}
                    </div>
                    <div className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                      {value}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}

              {/* Exact Director's Closing Quote */}
              <div className="relative p-6 rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] overflow-hidden mt-4">
                <div
                  className="absolute top-0 inset-x-0 h-px"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(245,158,11,0.6), transparent)',
                  }}
                />
                <div className="font-editorial text-4xl text-amber-500/40 leading-none mb-1">
                  &ldquo;
                </div>
                <p className="font-editorial italic text-xl text-neutral-700 dark:text-neutral-200 leading-snug m-0">
                  Every great product starts with a conversation. Let&apos;s start ours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Classic Film End-Credit Colophon */}
        <div className="mt-16 pt-8 pb-6 border-t border-neutral-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono-tech text-xs text-neutral-500 m-0">
            © 2025 Aaron M. Cañada
          </p>

          <div className="flex items-center gap-4">
            <span className="font-editorial italic text-lg text-amber-500/80">Fin.</span>
            <img
              src="/aarvievewatermark.png"
              alt="Aarvieve"
              className="w-11 opacity-30 hover:opacity-75 transition-opacity duration-500"
            />
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-tech text-[10.5px] font-bold uppercase tracking-wider border border-neutral-300 dark:border-white/15 text-neutral-600 dark:text-neutral-300 hover:border-amber-500/60 hover:text-amber-500 transition-colors"
            style={{ background: 'transparent', cursor: 'pointer' }}
          >
            <ArrowUp size={12} />
            <span>Replay Act I</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
