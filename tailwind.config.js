/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        primary: {
          DEFAULT: '#0D9488',
          light: '#5EEAD4',
          dark: '#115E59',
        },
        // Accent colors
        accent: {
          DEFAULT: '#10B981',
          hover: '#059669',
        },
        // Surface colors
        surface: {
          DEFAULT: '#FBF9F6',
          elevated: '#FFFFFF',
        },
        // Text colors
        text: {
          primary: '#1F2937',
          secondary: '#4B5563',
          muted: '#9CA3AF',
        },
        // Keep existing warm palette colors
        'warm-offwhite': '#FBF9F6',
        'deep-charcoal': '#2B2B2B',
        'soft-terracotta': '#E6B8A2',
        'sage': '#B5C9B4',
        'powder-blue': '#B8CFE0',
        'butter': '#F4E8C1',
      },
      fontFamily: {
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': 'var(--text-hero)',
        'h1': 'var(--text-h1)',
        'h2': 'var(--text-h2)',
        'h3': 'var(--text-h3)',
      },
      lineHeight: {
        'tight': 'var(--leading-tight)',
        'normal': 'var(--leading-normal)',
        'relaxed': 'var(--leading-relaxed)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'xl': 'var(--shadow-xl)',
        'glow-primary': 'var(--glow-primary)',
        'glow-accent': 'var(--glow-accent)',
      },
      backgroundImage: {
        'gradient-asset': 'var(--gradient-asset)',
        'gradient-family': 'var(--gradient-family)',
        'gradient-vault': 'var(--gradient-vault)',
        'gradient-score': 'var(--gradient-score)',
        'gradient-nominee': 'var(--gradient-nominee)',
        'gradient-tax': 'var(--gradient-tax)',
      },
      animation: {
        'spring-bounce': 'springBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'heartbeat': 'heartbeat 3s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
