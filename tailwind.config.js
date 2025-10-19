/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'hsl(var(--bg))',
        text: 'hsl(var(--text))',
        accent: 'hsl(var(--accent))',
        border: 'hsl(var(--border))',
        danger: 'hsl(var(--danger))',
        primary: 'hsl(var(--primary))',
        success: 'hsl(var(--success))',
        surface: 'hsl(var(--surface))',
        warning: 'hsl(var(--warning))',
        'text-muted': 'hsl(var(--text-muted))',
        'primary-hover': 'hsl(var(--primary-hover))',
        'surface-hover': 'hsl(var(--surface-hover))',
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slide-up 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { 
            opacity: 1,
            boxShadow: '0 0 20px hsla(142 76% 36% / 0.3)',
          },
          '50%': { 
            opacity: 0.8,
            boxShadow: '0 0 20px hsla(142 76% 36% / 0.6)',
          },
        },
        'slide-up': {
          '0%': { 
            opacity: 0,
            transform: 'translateY(10px)',
          },
          '100%': { 
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}