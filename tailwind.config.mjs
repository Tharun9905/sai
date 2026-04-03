/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'gold': '#C9A84C',
        'gold-light': '#F0D080',
        'deep-blue': '#0A1628',
        'navy': '#112240',
        'slate': '#1E3A5F',
        'white-text': '#F8F9FF',
        'muted': '#8899AA',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
