/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#06281C',
          950: '#041D14',
          900: '#06281C',
          800: '#0B3D2B',
          700: '#0F5132',
          600: '#15603D',
        },
        primary: {
          50: '#E7F3EC',
          100: '#D3E9DC',
          200: '#A9D3BB',
          300: '#78B996',
          400: '#4C9E73',
          500: '#2B8557',
          600: '#1C6B45',
          700: '#0F5132',
          800: '#0B3D2B',
          900: '#06281C',
        },
        gold: {
          50: '#FDF9EA',
          100: '#FBF3D5',
          150: '#F6E7B4',
          200: '#F0DDA0',
          300: '#E4C878',
          400: '#D4AF37',
          500: '#C9A227',
          600: '#A8821C',
          700: '#876616',
          800: '#654B10',
          900: '#45330A',
        },
        sand: {
          50: '#FBF7EE',
          100: '#F6F1E4',
          200: '#EDE5D2',
          300: '#DDD3BA',
          400: '#C4B896',
        },
        ink: {
          DEFAULT: '#14201A',
          900: '#14201A',
          800: '#1D2B23',
          700: '#2C3A31',
          600: '#40503F',
          500: '#5A6A5C',
          400: '#7C8A7E',
          300: '#A8B3A7',
          200: '#D3D9D1',
          100: '#E8ECE6',
        },
        // Kept so any unrelated utility still resolves; warmed to match the theme.
        slate2: {
          50: '#F7F6F1',
          100: '#ECEAE2',
          200: '#DDD9CC',
          300: '#BFB9A8',
          400: '#8C8778',
          500: '#66625A',
          600: '#4B4942',
          700: '#35332E',
          800: '#23221E',
          900: '#14201A',
        },
        success: { 50: '#EAF7EE', 500: '#2E9E5B', 600: '#24804A', 700: '#1B6238' },
        warning: { 50: '#FDF3E0', 500: '#D69A2D', 600: '#B67E22' },
        error: { 50: '#FCEDED', 500: '#C8454B', 600: '#A5383D', 700: '#832D31' },
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      maxWidth: {
        page: '1200px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 2px 10px -4px rgba(20, 32, 26, 0.10), 0 10px 30px -18px rgba(20, 32, 26, 0.16)',
        lift: '0 18px 45px -22px rgba(6, 40, 28, 0.45), 0 4px 14px -8px rgba(20, 32, 26, 0.20)',
        glow: '0 0 45px -10px rgba(212, 175, 55, 0.55)',
        ringgold: '0 0 0 1px rgba(212, 175, 55, 0.35), 0 22px 50px -28px rgba(6, 40, 28, 0.55)',
        glass: 'inset 0 1px 0 0 rgba(255,255,255,0.18), 0 24px 60px -30px rgba(4, 29, 20, 0.65)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -16px, 0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(12px, -26px, 0) scale(1.05)' },
        },
        'spin-slower': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(212, 175, 55, 0.45)' },
          '70%': { boxShadow: '0 0 0 16px rgba(212, 175, 55, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(212, 175, 55, 0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        dash: {
          to: { strokeDashoffset: '-24' },
        },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        'float-slow': 'float-slow 14s ease-in-out infinite',
        'spin-slower': 'spin-slower 160s linear infinite',
        shimmer: 'shimmer 3.2s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
        marquee: 'marquee 38s linear infinite',
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-up': 'slide-up 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        dash: 'dash 1.6s linear infinite',
      },
      minHeight: {
        tap: '48px',
      },
    },
  },
  plugins: [],
};
