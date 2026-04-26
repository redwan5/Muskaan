import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-fixed-dim": "#e4c285",
        "on-secondary-container": "#b5b5b5",
        "on-tertiary-fixed": "#1c1c18",
        "inverse-on-surface": "#313030",
        "tertiary-fixed-dim": "#c9c6c1",
        "primary-fixed": "#ffdea4",
        "primary": "#e6c487",
        "surface-container-high": "#2a2a2a",
        "on-background": "#e5e2e1",
        "surface-bright": "#393939",
        "on-surface-variant": "#d0c5b5",
        "on-surface": "#e5e2e1",
        "tertiary-fixed": "#e5e2dc",
        "surface-tint": "#e4c285",
        "surface-container-low": "#1c1b1b",
        "secondary": "#c6c6c6",
        "background": "#131313",
        "on-error": "#690005",
        "surface-container": "#20201f",
        "on-primary-fixed": "#261900",
        "surface-container-highest": "#353535",
        "on-secondary-fixed": "#1b1b1b",
        "on-tertiary-fixed-variant": "#474743",
        "on-error-container": "#ffdad6",
        "error-container": "#93000a",
        "on-tertiary-container": "#41413d",
        "on-tertiary": "#31312d",
        "on-primary-fixed-variant": "#5a4312",
        "primary-container": "#c9a96e",
        "error": "#ffb4ab",
        "surface-container-lowest": "#0e0e0e",
        "on-primary-container": "#543d0c",
        "inverse-primary": "#745a27",
        "outline-variant": "#4d463a",
        "inverse-surface": "#e5e2e1",
        "tertiary-container": "#afada8",
        "outline": "#998f81",
        "on-secondary": "#303030",
        "surface-dim": "#131313",
        "secondary-fixed-dim": "#c6c6c6",
        "tertiary": "#cbc8c3",
        "secondary-fixed": "#e2e2e2",
        "on-secondary-fixed-variant": "#474747",
        "secondary-container": "#474747",
        "surface": "#131313",
        "on-primary": "#412d00",
        "surface-variant": "#353535"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "stack-md": "1.5rem",
        "stack-lg": "3rem",
        "gutter": "1.5rem",
        "stack-sm": "0.5rem",
        "margin-page": "4rem"
      },
      fontFamily: {
        "label-sm": ["Public Sans"],
        "headline-xl": ["Epilogue"],
        "body-md": ["Public Sans"],
        "headline-md": ["Epilogue"],
        "body-lg": ["Public Sans"]
      },
      fontSize: {
        "label-sm": ["12px", { lineHeight: "1", letterSpacing: "0.1em", fontWeight: "600" }],
        "headline-xl": ["48px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "1.3", letterSpacing: "0.01em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
};
export default config;
