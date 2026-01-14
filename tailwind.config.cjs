/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        sapphire: "#0B1E3A",
        coal: "#0F172A",
        sand: "#F6F3ED",
        oyster: "#E9E4DB",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
