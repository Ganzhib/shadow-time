import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#FFE29F',
          dark: '#667EEA',
        },
      },
    },
  },
  plugins: [],
};

export default config;

