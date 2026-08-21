/* GENERATED FROM tokens.json -- DO NOT EDIT. Run scripts/build-tokens.mjs. */
// Portable design tokens (colors as hex). Web consumes the theme via
// src/index.css; mobile (Expo) and any other platform import this object so the
// whole product shares one source of truth.
export const tokens = {
  "color": {
    "light": {
      "background": "#F7F9FC",
      "foreground": "#17233B",
      "border": "#DCE3EC",
      "card": "#FFFFFF",
      "cardForeground": "#17233B",
      "popover": "#FFFFFF",
      "popoverForeground": "#17233B",
      "primary": "#132A4A",
      "primaryForeground": "#FFFFFF",
      "secondary": "#EEF3F8",
      "secondaryForeground": "#132A4A",
      "muted": "#F1F5F9",
      "mutedForeground": "#65748A",
      "accent": "#D1A62A",
      "accentForeground": "#1F2937",
      "destructive": "#B63D4A",
      "destructiveForeground": "#FFFFFF",
      "input": "#DCE3EC",
      "ring": "#132A4A",
      "success": "#1F8A62",
      "successForeground": "#FFFFFF",
      "successSurface": "#E8F5EF",
      "warning": "#B87812",
      "warningForeground": "#FFFFFF",
      "warningSurface": "#FFF5DC",
      "risk": "#B63D4A",
      "riskForeground": "#FFFFFF",
      "riskSurface": "#FCEBED",
      "chart1": "#132A4A",
      "chart2": "#1F8A62",
      "chart3": "#D1A62A",
      "chart4": "#65748A",
      "chart5": "#B63D4A",
      "sidebar": "#F3F6FA",
      "sidebarForeground": "#536176",
      "sidebarBorder": "#DCE3EC",
      "sidebarPrimary": "#132A4A",
      "sidebarPrimaryForeground": "#FFFFFF",
      "sidebarAccent": "#E4EBF3",
      "sidebarAccentForeground": "#132A4A",
      "sidebarRing": "#132A4A"
    },
    "dark": {
      "background": "#0D1727",
      "foreground": "#F4F7FB",
      "border": "#2A3C54",
      "card": "#142238",
      "cardForeground": "#F4F7FB",
      "popover": "#142238",
      "popoverForeground": "#F4F7FB",
      "primary": "#D1A62A",
      "primaryForeground": "#132A4A",
      "secondary": "#20324A",
      "secondaryForeground": "#F4F7FB",
      "muted": "#1A2A40",
      "mutedForeground": "#A5B4C8",
      "accent": "#D1A62A",
      "accentForeground": "#132A4A",
      "destructive": "#E46A75",
      "destructiveForeground": "#0D1727",
      "input": "#2A3C54",
      "ring": "#D1A62A",
      "success": "#4FC793",
      "successForeground": "#0D1727",
      "successSurface": "#163A32",
      "warning": "#F0B646",
      "warningForeground": "#0D1727",
      "warningSurface": "#453411",
      "risk": "#E46A75",
      "riskForeground": "#0D1727",
      "riskSurface": "#48232C",
      "chart1": "#D1A62A",
      "chart2": "#4FC793",
      "chart3": "#8BA4C7",
      "chart4": "#F0B646",
      "chart5": "#E46A75",
      "sidebar": "#101E32",
      "sidebarForeground": "#C7D4E4",
      "sidebarBorder": "#2A3C54",
      "sidebarPrimary": "#D1A62A",
      "sidebarPrimaryForeground": "#132A4A",
      "sidebarAccent": "#20324A",
      "sidebarAccentForeground": "#F4F7FB",
      "sidebarRing": "#D1A62A"
    }
  },
  "fontFamily": {
    "sans": [
      "Inter",
      "ui-sans-serif",
      "system-ui",
      "sans-serif"
    ],
    "serif": [
      "DM Serif Display",
      "Georgia",
      "serif"
    ],
    "mono": [
      "IBM Plex Mono",
      "ui-monospace",
      "SFMono-Regular",
      "monospace"
    ]
  },
  "radius": "0.375rem",
  "spacing": "0.25rem"
} as const;

export type Tokens = typeof tokens;
export default tokens;
