/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        mylight: {
          "primary": "#2563eb",   // custom blue
          "secondary": "#9333ea", // purple
          "accent": "#f43f5e",    // rose
          "neutral": "#1e293b",   // neutral dark gray
          "base-100": "#fdfdfd",  // page background
          "base-content": "#1f2937", // text color
          "info": "#0ea5e9",
          "success": "#22c55e",
          "warning": "#facc15",
          "error": "#ef4444",
        },
        mydark: {
          ...require("daisyui/src/theming/themes")["dark"], // keep DaisyUI dark
        },
      },
    ],
  },
};
