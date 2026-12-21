// Forte Advice Design Tokens (auto-generated)
// DO NOT EDIT — regenerate with: npm run build

export const meta = {
  "name": "Forte Advice Design System",
  "version": "0.10.0",
  "updated": "2026-12-21"
};

export const typography = {
  "fontFamily": {
    "sans": "Geist",
    "mono": "Geist Mono",
    "powerpoint": "Aptos",
    "powerpointHeading": "Aptos Display"
  },
  "fontWeight": {
    "regular": 400,
    "medium": 500,
    "semibold": 600,
    "bold": 700
  },
  "scale": {
    "h1": {
      "fontSize": "2.25rem",
      "lineHeight": "2.5rem",
      "fontWeight": 700,
      "tailwind": "text-4xl font-bold"
    },
    "h2": {
      "fontSize": "1.875rem",
      "lineHeight": "2.25rem",
      "fontWeight": 600,
      "tailwind": "text-3xl font-semibold"
    },
    "h3": {
      "fontSize": "1.5rem",
      "lineHeight": "2rem",
      "fontWeight": 600,
      "tailwind": "text-2xl font-semibold"
    },
    "h4": {
      "fontSize": "1.25rem",
      "lineHeight": "1.75rem",
      "fontWeight": 600,
      "tailwind": "text-xl font-semibold"
    },
    "body": {
      "fontSize": "1rem",
      "lineHeight": "1.5rem",
      "fontWeight": 400,
      "tailwind": "text-base"
    },
    "bodySmall": {
      "fontSize": "0.875rem",
      "lineHeight": "1.25rem",
      "fontWeight": 400,
      "tailwind": "text-sm"
    },
    "caption": {
      "fontSize": "0.75rem",
      "lineHeight": "1rem",
      "fontWeight": 500,
      "tailwind": "text-xs font-medium"
    },
    "code": {
      "fontSize": "0.875rem",
      "lineHeight": "1.25rem",
      "fontWeight": 400,
      "tailwind": "text-sm font-mono"
    }
  },
  "notes": {
    "powerpoint": "Aptos and Aptos Display are used in PowerPoint templates instead of Geist, since Aptos ships with Microsoft 365 and works without per-machine font installation. For all web/digital products, use Geist."
  }
};

export const icons = {
  "library": "phosphor",
  "defaultWeight": "regular",
  "weights": [
    "thin",
    "light",
    "regular",
    "bold",
    "fill",
    "duotone"
  ],
  "defaultSizes": [
    16,
    20,
    24,
    28
  ],
  "buttonSize": 14
};

export const colors = {
  "notes": {
    "colorScheme": "Each mode declares colorScheme so the generated CSS can emit the color-scheme property. Without it, native scrollbars, selects and date pickers stay light on a dark surface.",
    "errorForeground": "Text/icon colour for content sitting on state.error (shadcn --destructive-foreground). It is cream rather than the per-mode text.inverted, because text.inverted is dark plum in the dark modes and would be unreadable on the error red.",
    "focus": "The focus ring colour is mode-dependent and lives in each entry of colors.modes, surfaced as --focus / ring-focus. There is deliberately no colors.state.focus: a single global value would contradict the per-mode ones. Every value clears WCAG SC 1.4.11 (3:1) against both of its mode's surfaces, which validate.js enforces. Each is a step from the mode's own tone scale: highlight is kept where it clears the bar (Burgendy/Cream) but cannot be used on cream or ash grey, where it only reaches 2.5:1 and 2.1:1."
  },
  "primitives": {
    "darkPlum": "#221C38",
    "plum": "#39344B",
    "harbourMist": "#BBC6C5",
    "ashGrey": "#D6DDDC",
    "cream": "#F2F0E7",
    "cookieDough": "#EDE6C3",
    "burgendy": "#511E29",
    "darkBurgendy": "#3D0E18",
    "wine": "#751B2F",
    "highlight": "#FF6A3D",
    "white": "#FFFFFF"
  },
  "tones": {
    "harbourMist": {
      "50": "#F7F8F8",
      "100": "#EEF0F0",
      "200": "#D9DEDE",
      "300": "#BBC6C5",
      "400": "#919F9D",
      "500": "#738482",
      "600": "#5D6C6A",
      "700": "#4C5857",
      "800": "#414B4B",
      "900": "#394141",
      "950": "#262B2B"
    },
    "cream": {
      "50": "#ECE8DA",
      "100": "#E0DBC8",
      "200": "#D4CDB3",
      "300": "#CDC3A4",
      "400": "#B8A77F",
      "500": "#A99266",
      "600": "#9C815A",
      "700": "#82694C",
      "800": "#6A5642",
      "900": "#574737",
      "950": "#2E241C"
    },
    "plum": {
      "50": "#F4F4FA",
      "100": "#E7E7F2",
      "200": "#D4D4E9",
      "300": "#B7B8D9",
      "400": "#9595C5",
      "500": "#7F7BB6",
      "600": "#7269A7",
      "700": "#685D98",
      "800": "#594F7E",
      "900": "#494365",
      "950": "#39344B"
    },
    "burgendy": {
      "50": "#FBF4F7",
      "100": "#F7ECF0",
      "200": "#F1D9E3",
      "300": "#E7BACA",
      "400": "#D78FA8",
      "500": "#C76D89",
      "600": "#B2506A",
      "700": "#983E53",
      "800": "#7F3546",
      "900": "#6B303D",
      "950": "#511E29"
    }
  },
  "state": {
    "error": "#9D140F",
    "warning": "#CBAE54",
    "success": "#518579",
    "errorForeground": "#F2F0E7"
  },
  "modes": {
    "cream-plum": {
      "id": "light",
      "colorScheme": "light",
      "label": "Cream / Plum",
      "surface": {
        "primary": "#F2F0E7",
        "secondary": "#ECE8DA",
        "opaque": "rgba(242,240,231,0.6)"
      },
      "text": {
        "primary": "#221C38",
        "secondary": "#82694C",
        "inverted": "#F2F0E7",
        "disabled": "#B8A77F"
      },
      "button": {
        "primary": "#39344B",
        "primaryHover": "#221C38",
        "disabled": "#D4CDB3"
      },
      "stroke": {
        "harsh": "#221C38",
        "subtle": "#D4CDB3"
      },
      "focus": "#7269A7"
    },
    "plum-cream": {
      "id": "dark",
      "colorScheme": "dark",
      "label": "Plum / Cream",
      "surface": {
        "primary": "#221C38",
        "secondary": "#39344B",
        "opaque": "rgba(34,28,56,0.6)"
      },
      "text": {
        "primary": "#F2F0E7",
        "secondary": "#9595C5",
        "inverted": "#221C38",
        "disabled": "#7269A7"
      },
      "button": {
        "primary": "#ECE8DA",
        "primaryHover": "#D4CDB3",
        "disabled": "#39344B"
      },
      "stroke": {
        "harsh": "#F2F0E7",
        "subtle": "#39344B"
      },
      "focus": "#B7B8D9"
    },
    "cream-burgendy": {
      "id": "light-burgendy",
      "colorScheme": "light",
      "label": "Cream / Burgendy",
      "surface": {
        "primary": "#F2F0E7",
        "secondary": "#ECE8DA",
        "opaque": "rgba(242,240,231,0.6)"
      },
      "text": {
        "primary": "#3D0E18",
        "secondary": "#82694C",
        "inverted": "#F2F0E7",
        "disabled": "#B8A77F"
      },
      "button": {
        "primary": "#511E29",
        "primaryHover": "#3D0E18",
        "disabled": "#D4CDB3"
      },
      "stroke": {
        "harsh": "#3D0E18",
        "subtle": "#D4CDB3"
      },
      "focus": "#983E53"
    },
    "burgendy-cream": {
      "id": "dark-burgendy",
      "colorScheme": "dark",
      "label": "Burgendy / Cream",
      "surface": {
        "primary": "#3D0E18",
        "secondary": "#511E29",
        "opaque": "rgba(61,14,24,0.6)"
      },
      "text": {
        "primary": "#FF6A3D",
        "secondary": "#E7BACA",
        "inverted": "#3D0E18",
        "disabled": "#983E53"
      },
      "button": {
        "primary": "#F2F0E7",
        "primaryHover": "#D4CDB3",
        "disabled": "#511E29"
      },
      "stroke": {
        "harsh": "#FF6A3D",
        "subtle": "#511E29"
      },
      "focus": "#FF6A3D"
    },
    "grey": {
      "id": "grey",
      "colorScheme": "light",
      "label": "Grey",
      "surface": {
        "primary": "#D6DDDC",
        "secondary": "#BBC6C5",
        "opaque": "rgba(214,221,220,0.6)"
      },
      "text": {
        "primary": "#3D0E18",
        "secondary": "#983E53",
        "inverted": "#F2F0E7",
        "disabled": "#738482"
      },
      "button": {
        "primary": "#511E29",
        "primaryHover": "#3D0E18",
        "disabled": "#919F9D"
      },
      "stroke": {
        "harsh": "#511E29",
        "subtle": "#919F9D"
      },
      "focus": "#7F3546"
    }
  }
};

export const radius = {
  "none": "0",
  "input": "0.5rem",
  "card": "0.75rem",
  "pill": "9999px",
  "shadcnBase": "0.625rem"
};

export const motion = {
  "duration": "300ms",
  "easing": "ease-out"
};

export const components = {
  "button": {
    "height": "44px",
    "paddingX": "24px",
    "radius": "9999px",
    "iconSize": "14px",
    "iconCircleSize": "44px",
    "iconCircleOverlap": "-12px",
    "textOnlyIconGap": "8px"
  },
  "card": {
    "padding": "24px",
    "radius": "0.75rem"
  },
  "input": {
    "paddingX": "16px",
    "paddingY": "10px",
    "radius": "0.5rem"
  },
  "focusRing": {
    "width": "2px",
    "offset": "2px"
  }
};

export function modeColors(mode) {
  return colors.modes[mode];
}
