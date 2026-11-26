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
        bg: '#0a0a0c',
        bgElevated: '#111114',
        bgSurface: '#16161b',
        bgSubtle: 'rgba(255, 255, 255, 0.03)',
        ink: '#f5f3ee',
        inkSecondary: '#b8b3aa',
        inkMuted: '#78746c',
        border: 'rgba(255, 255, 255, 0.08)',
        borderStrong: 'rgba(255, 255, 255, 0.16)',
        accent: '#f09a36',
        accentSoft: 'rgba(240, 154, 54, 0.11)',
        accentBorder: 'rgba(240, 154, 54, 0.34)',
        accentInk: '#0a0a0c',
        emerald: '#34d399',
        emeraldSoft: 'rgba(52, 211, 153, 0.12)',
      }
    : {
        bg: '#f6f4ef',
        bgElevated: '#ffffff',
        bgSurface: '#efece5',
        bgSubtle: 'rgba(20, 20, 19, 0.03)',
        ink: '#141413',
        inkSecondary: '#4b4944',
        inkMuted: '#7a766e',
        border: 'rgba(20, 20, 19, 0.1)',
        borderStrong: 'rgba(20, 20, 19, 0.2)',
        accent: '#c96f12',
        accentSoft: 'rgba(201, 111, 18, 0.1)',
        accentBorder: 'rgba(201, 111, 18, 0.32)',
        accentInk: '#ffffff',
        emerald: '#059669',
        emeraldSoft: 'rgba(5, 150, 105, 0.1)',
      };

export const NAV_SECTIONS = [
  { id: 'home', num: '01', label: 'Index' },
  { id: 'about', num: '02', label: 'Dossier' },
  { id: 'services', num: '03', label: 'Craft' },
  { id: 'works', num: '04', label: 'Experience' },
  { id: 'projects', num: '05', label: 'Works' },
  { id: 'education', num: '06', label: 'Credentials' },
  { id: 'contact', num: '07', label: 'Contact' },
] as const;
