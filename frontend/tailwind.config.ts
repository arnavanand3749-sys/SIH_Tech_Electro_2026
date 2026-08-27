import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          950: '#070D18', // Deep Executive Navy (Official Gov)
          900: '#0B1528', // Background Navy
          850: '#101E38', // Surface Cards
          800: '#16294A', // Borders & Dividers
          750: '#1C335C', // Hover Surfaces
          700: '#233E6E', // Active Accents
        },
        national: {
          saffron: '#FF671F', // Official India Saffron
          white: '#FFFFFF',
          green: '#046A38',   // Official India Green
          navy: '#06038D',    // Ashoka Chakra Blue
          gold: '#C59B27',    // State Emblem Gold
        },
        gold: {
          DEFAULT: '#C59B27',
          500: '#D97706',
        },
        navy: {
          DEFAULT: '#1E3A8A',
          dark: '#0F172A',
          light: '#2563EB',
        },
        emerald: {
          DEFAULT: '#059669',
          dark: '#047857',
          light: '#10B981',
        },
        amber: {
          DEFAULT: '#D97706',
          dark: '#B45309',
          light: '#F59E0B',
        }
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
      }
    },
  },
  plugins: [],
};
export default config;
