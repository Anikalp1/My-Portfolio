import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/slices/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      // Deeper, less saturated navy than stock slate.
      colors: { slate: { ...colors.slate, 800: "#141a2c", 900: "#0b1020", 950: "#070a14" } },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
