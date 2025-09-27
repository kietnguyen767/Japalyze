/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx,js,jsx}",
    "./src/components/**/*.{ts,tsx,js,jsx}",
    "./src/pages/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brandBlue: {
          500: "#3B82F6",
          600: "#2563EB"
        },
        bgStart: "#0a0f2d",
        bgEnd: "#000000"
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg,#0a0f2d 0%, #000000 100%)',
        'cta-gradient': 'linear-gradient(90deg,#7c3aed,#3b82f6)'
      },
      boxShadow: {
        'neon': '0 8px 30px rgba(59,130,246,0.14)'
      }
    }
  },
  plugins: []
}
