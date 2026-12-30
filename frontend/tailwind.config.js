/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wh: {
          bg: '#FFFFFF',
          surface: '#F6F6F4',
          ink: '#111111',
          muted: '#666666',
          border: '#E5E5E3',
          mint: '#D7EFE0',
          'mint-ink': '#143D28',
          pitch: '#1B4332',
          'pitch-hover': '#2D6A4F'
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        marquee: 'marquee 18s linear infinite'
      }
    }
  },
  plugins: []
};
