import type { Language } from '@/i18n';

// The CVs live in /public so they keep a stable URL (also linked from llms.txt).
// They are copies of the CVs built in InterviewKit/cv: replace both together.
export const CV_CONFIG: Record<Language, { href: string; downloadName: string }> = {
  en: { href: '/Mohamed_Mousa_CV_EN.pdf', downloadName: 'Mohamed_Mousa_CV_EN.pdf' },
  it: { href: '/Mohamed_Mousa_CV_IT.pdf', downloadName: 'Mohamed_Mousa_CV_IT.pdf' },
};

export function getCvForLang(lang: Language) {
  return CV_CONFIG[lang];
}
