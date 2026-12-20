/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'soft-indigo': '#7C8CFF',
        'on-soft-indigo': '#0E0E10',
        'light-background': '#FAFAF8',
        'light-on-background': '#1A1A1A',
        'light-surface': '#F3F3F0',
        'light-on-surface': '#1A1A1A',
        'light-surface-hover': '#EAEAE5',
        'light-on-surface-hover': '#1A1A1A',
        'light-muted': '#5C5C66',
        'light-border': '#E2E2DC',
        'light-callout': '#F1F2FA',
        'light-on-callout': '#1A1A1A',
        'light-link': '#4353C3',
        'light-scrim': '#1A1A1A',
        'dark-background': '#0E0E10',
        'dark-on-background': '#E6E6E8',
        'dark-surface': '#151518',
        'dark-on-surface': '#E6E6E8',
        'dark-surface-hover': '#1C1C21',
        'dark-on-surface-hover': '#E6E6E8',
        'dark-muted': '#8A8A93',
        'dark-border': '#26262B',
        'dark-callout': '#13141D',
        'dark-on-callout': '#E6E6E8',
        'dark-scrim': '#08080A',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '8px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '48px',
        'page-margin': '32px',
      },
      fontFamily: {
        'headline': ['"Geist"', 'sans-serif'],
        'body': ['"Geist"', 'sans-serif'],
        'label': ['"Geist"', 'sans-serif'],
        'code': ['"Geist Mono"', 'monospace'],
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.4px', fontWeight: '600' }],
        'headline-md': ['20px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'headline-sm': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-md': ['16px', { lineHeight: '27px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
        'code-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'code-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
      },
      transitionDuration: {
        'state-change': '0ms',
      },
      transitionDelay: {
        'state-change': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'linear',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
