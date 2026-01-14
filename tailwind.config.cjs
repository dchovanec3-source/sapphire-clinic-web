/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        sapphire: "var(--sapphire-blue)",
        oyster: "var(--oyster-white)",
        sand: "var(--sand)",
        coal: "var(--coal)",
        white: "var(--white)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
