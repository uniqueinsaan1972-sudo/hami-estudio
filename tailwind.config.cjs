/** Tailwind is scoped to src/components/ui and has preflight OFF, so it never touches the site's hami.css styling. */
module.exports = {
  darkMode: "class",
  content: ["./src/components/ui/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: { extend: { fontFamily: { sans: ["Source Sans 3", "system-ui", "sans-serif"] } } },
  plugins: [],
};
