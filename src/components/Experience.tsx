import { Briefcase, Download, FolderGit2, GraduationCap } from 'lucide-react';
import { getCvForLang } from '@/config/cv';
import { useTranslation } from '@/i18n';

type EntryType = 'work' | 'edu' | 'project';

interface TimelineEntry {
  id: string;
  type: EntryType;
  highlight?: boolean;
  tags?: string[];
}

// Newest first. Text lives in i18n under experience.items.<id>.{title,org,period,desc};
// it mirrors the CV in assets/, so keep both in step.
const entries: TimelineEntry[] = [
  {
    id: 'exprivia',
    type: 'work',
    highlight: true,
    tags: ['ASP.NET Core', 'Angular', 'SQL Server', 'Redis', 'Docker', 'xUnit'],
  },
  { id: 'its', type: 'edu' },
  { id: 'finance', type: 'project', tags: ['ASP.NET Core', 'Microservices', 'Angular', 'Chart.js'] },
  { id: 'freelance', type: 'work', tags: ['C#', 'ASP.NET Core', 'RabbitMQ', 'Azure Service Bus', 'Serilog'] },
  { id: 'concentrix', type: 'work' },
  { id: 'mobile', type: 'work', tags: ['Flutter', 'Dart', 'Firebase'] },
];

const typeIcon = { work: Briefcase, edu: GraduationCap, project: FolderGit2 } as const;

export default function Experience() {
  const { lang, t } = useTranslation();
  const cv = getCvForLang(lang);

  return (
    <section id="experience" className="relative overflow-hidden section-block">
      <div
        aria-hidden="true"
        className="absolute top-1/3 -left-40 h-80 w-80 rounded-full bg-cyan/10 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 site-container">
        <div className="text-center mb-14 reveal">
          <span className="section-eyebrow">{t('experience.eyebrow')}</span>
          <h2 className="section-title">{t('experience.title')}</h2>
          <p className="section-subtitle">{t('experience.subtitle')}</p>
        </div>

        <ol className="relative mx-auto max-w-[820px]">
          {/* the vertical line */}
          <span
            aria-hidden="true"
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-[#38BDF8]/60 via-[rgba(148,163,184,0.25)] to-transparent"
          />

          {entries.map((e, i) => {
            const Icon = typeIcon[e.type];
            const base = `experience.items.${e.id}`;
            return (
              <li
                key={e.id}
                className="relative pl-14 pb-8 last:pb-0 reveal"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div
                  aria-hidden="true"
                  className={`absolute left-0 top-1 h-10 w-10 rounded-full flex items-center justify-center border ${
                    e.highlight
                      ? 'bg-gradient-to-br from-[#38BDF8] to-[#6366F1] border-transparent shadow-[0_0_24px_rgba(56,189,248,0.35)]'
                      : 'surface-card border-[rgba(56,189,248,0.25)]'
                  }`}
                >
                  <Icon className={`h-[18px] w-[18px] ${e.highlight ? 'text-ink-950' : 'text-[#38BDF8]'}`} />
                </div>

                <article
                  className={`min-w-0 rounded-[20px] p-5 sm:p-6 transition-all duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 ${
                    e.highlight
                      ? 'surface-card border-[rgba(56,189,248,0.35)] shadow-[0_0_48px_rgba(56,189,248,0.10)]'
                      : 'surface-card [@media(hover:hover)]:hover:border-[rgba(255,255,255,0.16)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#38BDF8]">
                      {t(`experience.types.${e.type}`)}
                    </span>
                    <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                    <time className="font-mono text-[13px] text-[#94A3B8]">{t(`${base}.period`)}</time>
                  </div>

                  <h3 className="text-[18px] md:text-[20px] font-semibold leading-snug text-[#F8FAFC] [text-wrap:balance]">
                    {t(`${base}.title`)}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-slate-300">{t(`${base}.org`)}</p>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#94A3B8] [text-wrap:pretty]">
                    {t(`${base}.desc`)}
                  </p>

                  {e.tags && (
                    <ul className="flex flex-wrap gap-2 mt-4">
                      {e.tags.map((tag) => (
                        <li key={tag} className="px-2.5 py-1 rounded-md text-xs font-mono chip-normal">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex justify-center reveal">
          <a
            href={cv.href}
            download={cv.downloadName}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3.5 rounded-xl border border-white/15 bg-white/5 text-[#F8FAFC] font-semibold hover:border-cyan/40 hover:bg-cyan/5 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
          >
            <Download className="h-5 w-5 shrink-0 text-cyan-glow" aria-hidden="true" />
            {t('experience.cta')}
          </a>
        </div>
      </div>
    </section>
  );
}
