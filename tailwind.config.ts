// tailwind.config.ts
import type { Config } from 'tailwindcss'

/** @type {import('tailwindcss').Config} */
export default {
  // A única responsabilidade essencial do config na v4 é apontar para seus arquivos.
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
} satisfies Config