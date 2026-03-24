export const colors = {
  bg: '#0F1115',
  card: '#1A1D24',
  cardHover: '#22262F',
  cardBorder: 'rgba(255,255,255,0.05)',
  cardBorderActive: 'rgba(255,255,255,0.12)',

  gradientStart: '#7C5CFC',
  gradientEnd: '#4B8BF5',
  gradientDim: 'rgba(124, 92, 252, 0.12)',

  optionA: '#7C5CFC',
  optionADim: 'rgba(124, 92, 252, 0.12)',
  optionAGlow: 'rgba(124, 92, 252, 0.35)',
  optionB: '#4B8BF5',
  optionBDim: 'rgba(75, 139, 245, 0.12)',
  optionBGlow: 'rgba(75, 139, 245, 0.35)',

  text: '#F0F0F8',
  textSecondary: '#8E8EA8',
  textMuted: '#505068',
  textInverse: '#FFFFFF',

  success: '#34D399',
  barTrack: 'rgba(255,255,255,0.06)',
  overlay: 'rgba(0,0,0,0.6)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
} as const;

export const fonts = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 26,
  hero: 32,
} as const;

export const weight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  heavy: '800' as const,
};
