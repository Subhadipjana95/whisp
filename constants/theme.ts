export const Colors = {
  light: {
    background: "#ffffff",
    foreground: "#0f1419",
    card: "#f7f8f8",
    cardForeground: "#0f1419",
    popover: "#ffffff",
    popoverForeground: "#0f1419",
    primary: "#0084d1",
    primaryForeground: "#ffffff",
    secondary: "#0f1419",
    secondaryForeground: "#ffffff",
    muted: "#e5e5e6",
    mutedForeground: "#0f1419",
    accent: "#e3ecf6",
    accentForeground: "#0084d1",
    destructive: "#f4212e",
    destructiveForeground: "#ffffff",
    border: "#959696",
    input: "#f7f9fa",
    ring: "#0084d1",
    chart1: "#1e9df1",
    chart2: "#00b87a",
    chart3: "#f7b928",
    chart4: "#17bf63",
    chart5: "#e0245e",
    sidebar: "#f7f8f8",
    sidebarForeground: "#0f1419",
    sidebarPrimary: "#1e9df1",
    sidebarPrimaryForeground: "#ffffff",
    sidebarAccent: "#e3ecf6",
    sidebarAccentForeground: "#1e9df1",
    sidebarBorder: "#e1e8ed",
    sidebarRing: "#1da1f2",
  },
  dark: {
    background: "#000000",
    foreground: "#cdd0d1",
    card: "#121418",
    cardForeground: "#d9d9d9",
    popover: "#000000",
    popoverForeground: "#e7e9ea",
    primary: "#00a6f4",
    primaryForeground: "#ffffff",
    secondary: "#f0f3f4",
    secondaryForeground: "#0f1419",
    muted: "#181818",
    mutedForeground: "#72767a",
    accent: "#061622",
    accentForeground: "#0084d1",
    destructive: "#f4212e",
    destructiveForeground: "#ffffff",
    border: "#242628",
    input: "#052f4a",
    ring: "#00a6f4",
    chart1: "#1e9df1",
    chart2: "#00b87a",
    chart3: "#f7b928",
    chart4: "#17bf63",
    chart5: "#e0245e",
    sidebar: "#17181c",
    sidebarForeground: "#d9d9d9",
    sidebarPrimary: "#1da1f2",
    sidebarPrimaryForeground: "#ffffff",
    sidebarAccent: "#061622",
    sidebarAccentForeground: "#1c9cf0",
    sidebarBorder: "#38444d",
    sidebarRing: "#1da1f2",
  },
} as const;

export const Lengths = {
  radius: 20.8, // 1.3rem assuming 16px base
  spacing: 4,   // 0.25rem assuming 16px base
} as const;

export const Shadows = {
  x: 0,
  y: 2,
  blur: 0,
  spread: 0,
  opacity: 0,
  color: "rgba(29, 161, 242, 0.15)",
  "2xs": "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
  xs: "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
  sm: "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
  md: "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
  lg: "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
  xl: "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
  "2xl": "0px 2px 0px 0px hsla(202.8, 89.1%, 53.1%, 0)",
} as const;

export const Blurs = {
  default: 0,
} as const;

export const Typography = {
  fontSans: "Open Sans, sans-serif",
  fontSerif: "Georgia, serif",
  fontMono: "Menlo, monospace",
  trackingNormal: 0,
} as const;

export const Theme = {
  Colors,
  Lengths,
  Shadows,
  Blurs,
  Typography,
} as const;

export type ColorType = typeof Colors.light;
export default Theme;