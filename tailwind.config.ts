// tailwind.config.ts

import type { Config } from "tailwindcss";

const config: Config = {
  // Specifies the files where Tailwind should look for class names.
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // The theme section is where you can customize your design system.
  theme: {
    extend: {
      // Example of extending the theme with custom properties.
      // You can add your own colors, spacing, fonts, etc.
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: "#3b82f6", // Example primary color
        secondary: "#6b7280", // Example secondary color
      },
    },
  },
  // The plugins section allows you to add official or third-party plugins.
  plugins: [],
};
export default config;
