import { useState, useEffect } from 'react';
import { Award, Calendar, ChevronLeft, ChevronRight, X, Maximize2, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { EDUCATION, CERTIFICATIONS } from '../../data/portfolio';

const Education = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Coursera' | 'Participation'>('All');

  const education = EDUCATION;
  const certifications = CERTIFICATIONS;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % certifications.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + certifications.length) % certifications.length : null
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, certifications.length]);

  const { ref: headRef, visible: headVisible } = useScrollReveal(0.1);

  const filteredCerts =
    activeFilter === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  const categoryStyle: Record<string, { pill: string; badge: string; dot: string }> = {
    Coursera: {
      pill: 'bg-blue-500 text-white border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.4)]',
      badge: 'text-blue-400 bg-blue-500/12 border-blue-500/30',
      dot: 'bg-blue-400',
    },
    Participation: {
      pill: 'bg-amber-500 text-neutral-950 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]',
      badge: 'text-amber-400 bg-amber-500/12 border-amber-500/30',
      dot: 'bg-amber-400',
    },
  };

  return (
    <section
      id="education"
      className="py-28 border-t border-neutral-200/80 dark:border-white/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Scene Slate Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`flex flex-wrap items-end justify-between gap-4 pb-8 mb-14 border-b border-neutral-200/80 dark:border-white/10 transition-all duration-700 ${
            headVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.24em] px-2.5 py-1 rounded border border-amber-500/40 bg-amber-500/10 text-amber-500">
                ACT IV // EDUCATION &amp; CERTS
              </span>
              <span className="h-px w-10 bg-amber-500/40" />
            </div>
            <h2
              className="m-0 font-extrabold tracking-tight text-neutral-900 dark:text-[#f5f2eb]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.0, letterSpacing: '-0.04em' }}
            >
              Education &amp;{' '}
              <span className="font-editorial italic font-normal text-amber-500">certs.</span>
            </h2>
          </div>

          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-neutral-500">
            35MM ARCHIVE // {certifications.length} FRAMES
          </span>
        </div>

        {/* ── PART 1: ILLUMINATED ACADEMIC TIMELINE REEL ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {education.map((edu, index) => (
            <div
              key={index}
              className="group relative rounded-3xl p-7 sm:p-8 border border-neutral-200 dark:border-white/12 bg-white/70 dark:bg-[#0b0b10]/85 backdrop-blur-xl hover:border-amber-500/50 transition-all duration-300 overflow-hidden"
            >
              <div
                className="absolute top-0 inset-x-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity"
                style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }}
              />

              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {edu.period}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  CHAPTER 0{index + 1}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-1.5">
                {edu.degree}
              </h3>

              <p className="inline-flex items-center gap-2 text-amber-500 font-semibold text-sm mb-4">
                <GraduationCap size={15} />
                {edu.institution}
              </p>

              <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-[15px] leading-relaxed mb-5">
                {edu.description}
              </p>

              <ul className="space-y-2 pt-4 border-t border-neutral-200 dark:border-white/10">
                {edu.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm"
                  >
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── PART 2: 35MM CONTACT-SHEET CERTIFICATIONS GALLERY ── */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-amber-500" />
              <h3 className="font-extrabold text-xl tracking-tight text-neutral-900 dark:text-white">
                Certifications
              </h3>
              <span className="font-mono-tech text-xs text-amber-500">({certifications.length})</span>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {(['All', 'Coursera', 'Participation'] as const).map((tab) => {
                const count =
                  tab === 'All'
                    ? certifications.length
                    : certifications.filter((c) => c.category === tab).length;
                const isActive = activeFilter === tab;
                const activeStyle =
                  tab !== 'All'
                    ? categoryStyle[tab].pill
                    : 'bg-amber-500 text-neutral-950 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]';
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide border transition-all duration-200 ${
                      isActive
                        ? activeStyle
                        : 'border-neutral-300 dark:border-white/15 text-neutral-600 dark:text-neutral-400 hover:border-amber-500/50'
                    }`}
                  >
                    {tab}{' '}
                    <span className="font-mono-tech text-[10px] opacity-75 ml-0.5">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 35mm Contact Sheet Frame Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCerts.map((cert) => {
              const globalIdx = certifications.indexOf(cert);
              return (
                <button
                  key={globalIdx}
                  onClick={() => setLightboxIndex(globalIdx)}
                  className="group relative text-left rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/12 bg-white/80 dark:bg-[#0a0a0f]/90 hover:border-amber-500/60 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-16px_rgba(245,158,11,0.28)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 flex flex-col"
                >
                  {/* 35mm Sprocket Strip Header */}
                  <div className="px-3 py-1.5 flex items-center justify-between border-b border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-black/60 font-mono-tech text-[9px] tracking-[0.16em] text-neutral-500">
                    <span className="text-amber-500 font-bold">
                      #{String(globalIdx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1 opacity-50">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <span
                          key={s}
                          className="w-2 h-1 rounded-[1px] bg-neutral-400 dark:bg-white/40"
                        />
                      ))}
                    </div>
                    <span>{cert.date}</span>
                  </div>

                  {/* Certificate Negative Preview */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 border border-amber-500/50 text-amber-400 font-mono-tech text-[9px] font-bold uppercase tracking-wider">
                        <Maximize2 size={9} />
                        View
                      </span>
                    </div>
                  </div>

                  {/* Frame Caption */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                    <p className="text-xs font-bold leading-snug text-neutral-800 dark:text-neutral-100 line-clamp-2 m-0">
                      {cert.name}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          categoryStyle[cert.category]?.badge ?? ''
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            categoryStyle[cert.category]?.dot ?? ''
                          }`}
                        />
                        {cert.category}
                      </span>
                      <span className="font-mono-tech text-[10px] text-neutral-500 truncate">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── PART 3: CERTIFICATIONS & COURSES END-CREDITS VAULT ── */}
        <div className="rounded-3xl border border-neutral-200 dark:border-white/12 bg-white/60 dark:bg-[#0b0b10]/75 backdrop-blur-xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-neutral-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-base text-neutral-900 dark:text-white m-0">
                Certifications &amp; Courses
              </h3>
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              FULL CREDITS INDEX
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {certifications.map((cert, index) => (
              <button
                key={index}
                onClick={() => setLightboxIndex(index)}
                className="px-3.5 py-1.5 bg-neutral-100/90 dark:bg-white/[0.04] hover:bg-amber-500/15 hover:border-amber-500/45 hover:text-amber-500 text-neutral-600 dark:text-neutral-300 text-xs font-medium rounded-full border border-neutral-200 dark:border-white/10 transition-all cursor-pointer"
              >
                {cert.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── THEATRICAL LIGHTBOX PROJECTION ── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4 animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white font-mono-tech text-xs">
              <span className="text-amber-400">
                FRAME {String(lightboxIndex + 1).padStart(2, '0')} / {certifications.length} ·{' '}
                {certifications[lightboxIndex].issuer}
              </span>
              <div className="flex items-center gap-2">
                <button
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + certifications.length) % certifications.length)
                  }
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % certifications.length)}
                  aria-label="Next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <img
              src={certifications[lightboxIndex].image}
              alt={certifications[lightboxIndex].name}
              className="w-auto max-w-full max-h-[76vh] object-contain rounded-xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            />

            <div className="text-center">
              <p className="text-white font-bold text-base m-0">
                {certifications[lightboxIndex].name}
              </p>
              <p className="font-mono-tech text-white/55 text-xs mt-1 m-0">
                {certifications[lightboxIndex].issuer} &middot; {certifications[lightboxIndex].date}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
