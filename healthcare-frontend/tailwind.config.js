import { createThemes } from 'tw-colors'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ...createThemes().colors,
      },
    },
  },
  plugins: [],
}