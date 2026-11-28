export interface EditorialPalette {
  bg: string;
  bgElevated: string;
  bgSurface: string;
  bgSubtle: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  border: string;
  borderStrong: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentInk: string;
  emerald: string;
  emeraldSoft: string;
}

export const getPalette = (isDark: boolean): EditorialPalette =>
  isDark
    ? {
        bg: '#08080a',
        bgElevated: '#101014',
        bgSurface: '#16161c',
        bgSubtle: 'rgba(255, 255, 255, 0.03)',
        ink: '#f5f2eb',
        inkSecondary: '#b2ada4',
        inkMuted: '#736f68',
        border: 'rgba(255, 255, 255, 0.085)',
        borderStrong: 'rgba(255, 255, 255, 0.17)',
        accent: '#f59e0b',
        accentSoft: 'rgba(245, 158, 11, 0.12)',
        accentBorder: 'rgba(245, 158, 11, 0.36)',
        accentInk: '#09090b',
        emerald: '#34d399',
        emeraldSoft: 'rgba(52, 211, 153, 0.12)',
      }
    : {
        bg: '#f4f1ea',
        bgElevated: '#ffffff',
        bgSurface: '#eae5dc',
        bgSubtle: 'rgba(20, 20, 19, 0.035)',
        ink: '#131312',
        inkSecondary: '#4a4742',
        inkMuted: '#7a766e',
        border: 'rgba(20, 20, 19, 0.11)',
        borderStrong: 'rgba(20, 20, 19, 0.22)',
        accent: '#d97706',
        accentSoft: 'rgba(217, 119, 6, 0.1)',
        accentBorder: 'rgba(217, 119, 6, 0.35)',
        accentInk: '#ffffff',
        emerald: '#059669',
        emeraldSoft: 'rgba(5, 150, 105, 0.1)',
      };

export const NAV_SECTIONS = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'services', num: '03', label: 'Services' },
  { id: 'works', num: '04', label: 'Works' },
  { id: 'projects', num: '05', label: 'Projects' },
  { id: 'education', num: '06', label: 'Education' },
  { id: 'contact', num: '07', label: 'Contact' },
] as const;
