/** Paleta y tipografías del Brand Book de Aldaria v1.0 */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        petroleo: { DEFAULT: "#142B35", 600: "#1B3A47", 700: "#102229" },
        champagne: "#D9C18F",
        marfil: { DEFAULT: "#F1E7D5", claro: "#F8F2E7" },
        salvia: "#73877B",
        carbon: "#333B40",
      },
      fontFamily: {
        titulo: ['"Montserrat Variable"', "Montserrat", "system-ui", "sans-serif"],
        cuerpo: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
      },
      maxWidth: { web: "72rem" },
    },
  },
  plugins: [],
};
