/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        back: "var(--back)",
        "variable-collection-black": "var(--variable-collection-black)",
        "variable-collection-grey": "var(--variable-collection-grey)",
        "variable-collection-red": "var(--variable-collection-red)",
        "variable-collection-white": "var(--variable-collection-white)",
        "variable-collection-yello": "var(--variable-collection-yello)",
      },
    },
  },
  plugins: [],
};
