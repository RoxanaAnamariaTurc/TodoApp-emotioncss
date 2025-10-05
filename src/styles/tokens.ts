export const colors = {
  background: "#0d0d0d",
  surface: "#1a1a1a",
  surfaceAlt: "#252525",
  surfaceCard: "#1f1f1f",
  border: "#333333",
  borderLight: "#404040",
  text: {
    primary: "#ffffff",
    secondary: "#e5e5e5",
    muted: "#999999",
    inverse: "#000000",
  },
  accent: {
    primary: "#d97706",
    primaryDark: "#b45309",
    primaryLight: "#f59e0b",
    success: "#10b981",
    danger: "#ef4444",
    warning: "#f59e0b",
  },
  autumn: {
    yellow: "#d97706",
    gold: "#b45309",
    amber: "#f59e0b",
    orange: "#fb923c",
    red: "#f87171",
  },
  green: {
    dark: "#1f2937",
    darker: "#111827",
    accent: "#065f46",
    muted: "#374151",
  },
} as const;

export const breakpoints = {
  mobile: "480px",
  tablet: "768px",
  desktop: "1024px",
  wide: "1280px",
} as const;

export const mq = {
  mobile: `@media (min-width: ${breakpoints.mobile})`,
  tablet: `@media (min-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.desktop})`,
  wide: `@media (min-width: ${breakpoints.wide})`,
} as const;

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
};

export const typography = {
  fontSize: {
    xs: "12px",
    sm: "14px",
    md: "16px",
    lg: "18px",
    xl: "24px",
    xxl: "32px",
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const borderRadius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  full: "9999px",
};

export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px rgba(0, 0, 0, 0.1)",
  lg: "0 8px 15px rgba(0, 0, 0, 0.15)",
};
