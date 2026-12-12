import type { Language } from '@/i18n';
import fallbackCv from '../../assets/Mohamed_Mousa_CV_IT.pdf';

// Automatically resolves localized CV files from /assets/ when added,
// falling back to Mohamed_Mousa_CV.pdf so the download link never breaks.
// The PDFs in /assets/ are copies of the CVs built in InterviewKit/cv: replace both together.
const cvAssets = import.meta.glob<string>('../../assets/*.pdf', {
  eager: true,
  import: 'default',
});

export const CV_CONFIG: Record<Language, { href: string; downloadName: string }> = {
  en: {
    href: cvAssets['../../assets/Mohamed_Mousa_CV_EN.pdf'] ?? fallbackCv,
    downloadName: 'Mohamed_Mousa_CV_EN.pdf',
  },
  it: {
    href: cvAssets['../../assets/Mohamed_Mousa_CV_IT.pdf'] ?? fallbackCv,
    downloadName: 'Mohamed_Mousa_CV_IT.pdf',
  },
};

export function getCvForLang(lang: Language) {
  return CV_CONFIG[lang];
}

