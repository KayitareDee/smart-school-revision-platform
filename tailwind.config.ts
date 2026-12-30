import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#172554", brand: "#2563eb", mint: "#d1fae5" } } },
  plugins: []
};
export default config;
