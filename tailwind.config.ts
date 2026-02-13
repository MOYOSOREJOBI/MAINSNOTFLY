import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ═══════════════════════════════════════════════════════════════════════════
      // Typography — Magazine-Quality Font Stack
      // ═══════════════════════════════════════════════════════════════════════════
      fontFamily: {
        // Display font for headlines and the logo
        display: ['var(--font-display)', 'Playfair Display', 'Georgia', 'serif'],
        // Body font for clean readability
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        // Accent font for page numbers and small details
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Color Palette — Luxury Paper & Ink
      // ═══════════════════════════════════════════════════════════════════════════
      colors: {
        // Paper tones (warm whites)
        paper: {
          50: '#FDFCFA',
          100: '#FAF9F5',
          200: '#F5F3ED',
          300: '#EBE8E0',
          400: '#DDD9CE',
          500: '#C8C3B5',
          600: '#A8A295',
          700: '#8A8477',
          800: '#6B665B',
          900: '#4D4943',
        },
        // Ink tones (warm blacks)
        ink: {
          50: '#F5F5F4',
          100: '#E5E5E3',
          200: '#D4D4D1',
          300: '#A3A3A0',
          400: '#737370',
          500: '#525250',
          600: '#3D3D3B',
          700: '#292928',
          800: '#1A1A19',
          900: '#0D0D0C',
          950: '#050505',
        },
        // Accent colors for UI elements
        accent: {
          gold: '#C9A962',
          rose: '#D4A5A5',
          sage: '#9CAF88',
          slate: '#708090',
        },
        // Surface colors for the "desk" behind the book
        surface: {
          light: '#E5E0D5',
          DEFAULT: '#D5D0C5',
          dark: '#C5C0B5',
        },
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Spacing — Generous whitespace for luxury feel
      // ═══════════════════════════════════════════════════════════════════════════
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Shadows — Realistic book and paper shadows
      // ═══════════════════════════════════════════════════════════════════════════
      boxShadow: {
        // The book sitting on the desk
        'book': '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 12px 24px -8px rgba(0, 0, 0, 0.15)',
        'book-hover': '0 30px 60px -15px rgba(0, 0, 0, 0.3), 0 15px 30px -10px rgba(0, 0, 0, 0.2)',
        // Page shadow from spine
        'page-left': 'inset -40px 0 60px -30px rgba(0, 0, 0, 0.12), inset -3px 0 8px -2px rgba(0, 0, 0, 0.08)',
        'page-right': 'inset 40px 0 60px -30px rgba(0, 0, 0, 0.12), inset 3px 0 8px -2px rgba(0, 0, 0, 0.08)',
        // Flip shadow cast during page turn
        'flip': '0 0 40px 10px rgba(0, 0, 0, 0.15)',
        // UI elements
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'medium': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Border Radius — Subtle curves for pages
      // ═══════════════════════════════════════════════════════════════════════════
      borderRadius: {
        'page': '3px',
        'book': '4px',
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Animations — Smooth, luxurious motion
      // ═══════════════════════════════════════════════════════════════════════════
      animation: {
        // Page flip animation
        'flip-forward': 'flipForward 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        'flip-backward': 'flipBackward 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        // Subtle entrance animations
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        // Loading shimmer
        'shimmer': 'shimmer 2s linear infinite',
        // Subtle float for UI elements
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        flipForward: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(-180deg)' },
        },
        flipBackward: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Transitions — Consistent easing
      // ═══════════════════════════════════════════════════════════════════════════
      transitionTimingFunction: {
        'page': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-soft': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Z-Index Scale — Proper layering
      // ═══════════════════════════════════════════════════════════════════════════
      zIndex: {
        'page': '10',
        'spine': '20',
        'flip': '30',
        'flip-zone': '40',
        'header': '50',
        'modal-backdrop': '100',
        'modal': '110',
        'toast': '120',
        'cursor': '9999',
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Aspect Ratios — Magazine page proportions
      // ═══════════════════════════════════════════════════════════════════════════
      aspectRatio: {
        'page': '2 / 3',        // Standard magazine page
        'spread': '4 / 3',      // Two-page spread
        'square': '1 / 1',
      },
      
      // ═══════════════════════════════════════════════════════════════════════════
      // Backdrop Blur — Glassmorphism effects
      // ═══════════════════════════════════════════════════════════════════════════
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [
    // Custom plugin for the paper texture
    function({ addUtilities }: { addUtilities: Function }) {
      addUtilities({
        '.paper-texture': {
          'background-image': `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          'background-blend-mode': 'multiply',
        },
        '.grain-overlay': {
          'background-image': `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
        },
      });
    },
  ],
};

export default config;
