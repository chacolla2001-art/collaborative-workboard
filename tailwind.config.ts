import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: { extend: {
      colors: {
        brand: {
          50: "#eef5f5",
          100: "#dbeae9",
          200: "#b7d6d4",
          300: "#87bbb7",
          400: "#579f9a",
          500: "#2e8881",
          600: "#0F766E",
          700: "#0e655f",
          800: "#0d5451",
          900: "#0d4443",
          950: "#0c3233",
        },
      },
    } },
  plugins: [],
};

export default config;
