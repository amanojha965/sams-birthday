/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'soft-pink': '#FFF0F5',
        'blush-pink': '#F8C8DC',
        'dusty-rose': '#E8A0BF',
        'warm-cream': '#FFF7ED',
        'pastel-lavender': '#DCCBFA',
        'champagne-gold': '#F6D88C',
        'deep-rose': '#702C48',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Dancing Script"', '"Great Vibes"', 'cursive'],
        vibes: ['"Great Vibes"', '"Dancing Script"', 'cursive'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        dreamy: '0 20px 50px -15px rgba(112, 44, 72, 0.16), 0 8px 20px -8px rgba(232, 160, 191, 0.28)',
        polaroid: '0 14px 35px -10px rgba(112, 44, 72, 0.22), 0 4px 12px rgba(112, 44, 72, 0.08)',
        glow: '0 0 28px rgba(246, 216, 140, 0.55), 0 10px 30px rgba(232, 160, 191, 0.45)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
