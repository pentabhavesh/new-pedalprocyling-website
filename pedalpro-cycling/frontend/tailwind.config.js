/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        pedal: { darkBg: '#0B1120', cardBg: '#111A2E', cardBorder: '#26334D', bluePrimary: '#2563EB', blueAccent: '#38BDF8', textMuted: '#94A3B8' },
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        fadeUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulseRing: { '0%': { transform: 'scale(.9)', opacity: 0.7 }, '100%': { transform: 'scale(1.8)', opacity: 0 } },
        wheel: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        fadeUp: 'fadeUp .7s ease-out both',
        pulseRing: 'pulseRing 2s ease-out infinite',
        wheel: 'wheel 3s linear infinite',
      },
    },
  },
  plugins: [],
};
