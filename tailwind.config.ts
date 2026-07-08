import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "peak-black": "#050505",
        "peak-cyan": "#00E5FF",
        "peak-red": "#FF3D00",
      },
    },
  },
  plugins: [],
};
export default config;
