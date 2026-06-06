/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  safelist: [
    // Dynamic color classes used in StatCard, HealthScore, recommendations page
    { pattern: /bg-(sky|red|yellow|orange|emerald|indigo|violet|slate)-(400|500|600|700|800|900)\/(5|10|20|30)/ },
    { pattern: /text-(sky|red|yellow|orange|emerald|indigo|violet|slate)-(300|400|500)/ },
    { pattern: /border-(sky|red|yellow|orange|emerald|indigo|violet|slate)-(500)\/(20|30|50)/ },
    'bg-sky-500/10', 'bg-red-500/10', 'bg-yellow-500/10', 'bg-emerald-500/10',
    'bg-orange-500/10', 'bg-indigo-500/10', 'bg-violet-500/10',
    'text-sky-400', 'text-red-400', 'text-yellow-400', 'text-emerald-400',
    'text-orange-400', 'text-indigo-400', 'text-violet-400',
    'border-sky-500/20', 'border-red-500/20', 'border-yellow-500/20',
    'border-emerald-500/20', 'border-orange-500/20',
    'hover:border-sky-500/30', 'hover:border-red-500/30', 'hover:border-yellow-500/30',
    'hover:border-emerald-500/30',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono, monospace)', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          900: '#0c4a6e',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(210,100%,56%,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,100%,93%,0.04) 0px, transparent 50%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
    },
  },
  plugins: [],
}
