export const colors = {
  ink: '#241710',
  ink2: '#4A3B30',
  paper: '#EFECE5',
  surface: '#FFFFFF',
  leaf: '#2F5D46',
  leafSoft: '#E0EAE3',
  brass: '#C7782B',
  brassSoft: '#F6E7D6',
  danger: '#B3261E',
  muted: '#6E645B',
  line: '#DCD5C8',
} as const;

export type ColorKey = keyof typeof colors;

export const space = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 } as const;
export const radius = { sm: 12, md: 16, lg: 20, pill: 20 } as const;
export const hit = 44; // minimum tap target, WCAG AA
