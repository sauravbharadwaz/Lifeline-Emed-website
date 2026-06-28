// Shared Tailwind Play CDN theme configuration for all Lifeline Emed pages.
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "accent": "#00C2D1",
        "primary-deep": "#0F4C81",
        "on-primary-fixed-variant": "#07497d",
        "primary-fixed-dim": "#a0c9ff",
        "inverse-on-surface": "#2b313b",
        "on-secondary-fixed-variant": "#004f56",
        "on-error": "#690005",
        "surface-container-high": "#252a34",
        "outline": "#8c919a",
        "on-secondary-container": "#00494f",
        "on-error-container": "#ffdad6",
        "on-primary": "#00325a",
        "surface-dim": "#0e141d",
        "tertiary": "#ffb780",
        "on-secondary": "#00363b",
        "on-tertiary-fixed": "#2f1400",
        "primary-fixed": "#d2e4ff",
        "secondary-fixed": "#88f3ff",
        "on-tertiary-fixed-variant": "#6f3800",
        "on-tertiary-container": "#f9a767",
        "primary-container": "#0f4c81",
        "surface-variant": "#30353f",
        "on-secondary-fixed": "#001f23",
        "surface-tint": "#a0c9ff",
        "surface-container": "#1a2029",
        "inverse-primary": "#2d6197",
        "tertiary-fixed": "#ffdcc4",
        "surface": "#0e141d",
        "background": "#060B14",
        "secondary": "#42dceb",
        "error-container": "#93000a",
        "inverse-surface": "#dee2f0",
        "surface-container-highest": "#30353f",
        "on-tertiary": "#4e2600",
        "tertiary-container": "#743b00",
        "on-primary-container": "#8ebdf9",
        "on-surface": "#dee2f0",
        "on-primary-fixed": "#001c37",
        "primary": "#a0c9ff",
        "surface-bright": "#343944",
        "surface-container-lowest": "#090e17",
        "secondary-fixed-dim": "#3ed9e9",
        "secondary-container": "#00c0cf",
        "error": "#ffb4ab",
        "on-surface-variant": "#c2c7d1",
        "tertiary-fixed-dim": "#ffb780",
        "outline-variant": "#42474f",
        "surface-container-low": "#161c25",
        "on-background": "#dee2f0"
      },
      borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "2xl": "1.5rem", "full": "9999px" },
      spacing: {
        "gutter": "24px", "container-max": "1440px", "stack-lg": "32px",
        "margin-desktop": "64px", "margin-mobile": "20px", "stack-sm": "8px",
        "stack-md": "16px", "stack-xl": "64px"
      },
      fontFamily: {
        "headline-lg": ["Inter"], "display-lg-mobile": ["Inter"], "headline-xl": ["Inter"],
        "caption": ["Inter"], "headline-md": ["Inter"], "display-lg": ["Inter"],
        "body-lg": ["Inter"], "body-md": ["Inter"], "label-md": ["Inter"]
      },
      fontSize: {
        "headline-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "600" }],
        "display-lg-mobile": ["40px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "headline-xl": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.025em", "fontWeight": "700" }],
        "caption": ["12px", { "lineHeight": "1.4", "fontWeight": "400" }],
        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "display-lg": ["68px", { "lineHeight": "1.05", "letterSpacing": "-0.03em", "fontWeight": "800" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "label-md": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "500" }]
      }
    }
  }
};
