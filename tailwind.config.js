/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // AL NAWRAS brand palette (Dec 2026) — sampled from the official logo.
        // Token names are kept from the previous theme so every component picks
        // up the new colours without markup changes:
        //   navy  = deep navy (primary)     flame = corporate red (secondary)
        //   paper = white / light grey      ink   = navy-charcoal text
        bgdark: "#002A54",     // deep navy — banners, dark sections
        bgdarker: "#001B38",   // darker navy — overlays, footer
        panel: "#1B3F6E",
        panel2: "#3C5F8C",
        steel: "#3C5F8C",
        steellight: "#D9E1EC", // light text on navy
        flame1: "#C8161D",     // corporate red — CTAs, highlights
        flame2: "#E0393F",     // lighter red — text on navy, hovers
        ember: "#9E1016",      // dark red — pressed / hover
        gold: "#C8161D",       // was an orange accent; gradients now stay red
        paper: "#F3F5F8",      // light grey section background
        paper2: "#E8ECF1",
        ink: "#10233F",        // headings / strong text (navy-charcoal)
        inksoft: "#4A505C",    // body text (dark charcoal)
        navy: "#002A54",
        navydeep: "#001B38",
        footerdark: "#001B38",
        aiBlue1: "#002A54",
        aiBlue2: "#1B3F6E",
      },
      fontFamily: {
        // Montserrat = the typeface of the official logo ("SAFETY & SECURITY SYSTEMS LLC")
        display: ["Montserrat", "Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        flame: "0 6px 16px -8px rgba(158,16,22,.6)",
      },
    },
  },
  plugins: [],
};
