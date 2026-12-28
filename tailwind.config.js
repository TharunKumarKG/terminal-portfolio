const v = (n) => `var(--${n})`;
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: { bg: v("bg"), fg: v("fg"), dim: v("dim"), accent: v("a"), hi: v("b") } } },
};
