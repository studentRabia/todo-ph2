/**
 * Design Tokens
 *
 * This file exports all design tokens used throughout the application.
 * These values should match the Tailwind configuration and CSS custom properties.
 *
 * @see tailwind.config.ts
 * @see app/globals.css
 */

// Color Tokens
export const colors = {
  primary: {
    50: "#EEF2FF",
    100: "#E0E7FF",
    500: "#6366F1",
    600: "#4F46E5", // Main primary
    700: "#4338CA", // Hover
    800: "#3730A3",
  },
  gray: {
    50: "#FAFAFA", // Background
    100: "#F5F5F5",
    200: "#E5E7EB", // Border
    300: "#D1D5DB",
    500: "#6B7280", // Text secondary
    700: "#374151", // Text primary
    900: "#111827", // Text heading
  },
  success: "#10B981",
  danger: "#EF4444",
  warning: "#F59E0B",
} as const;

// Typography Tokens
export const typography = {
  fontFamily: {
    sans: "Inter, system-ui, sans-serif",
    mono: "JetBrains Mono, monospace",
  },
  fontSize: {
    xs: "12px", // Meta text
    sm: "14px", // Body text
    base: "16px",
    lg: "18px",
    xl: "20px", // Section heading
    "2xl": "24px",
    "3xl": "32px", // Page title
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5, // Body text
    relaxed: 1.625,
  },
} as const;

// Spacing Tokens (8px base grid)
export const spacing = {
  0: "0px",
  1: "4px", // xs
  2: "8px", // sm
  3: "12px",
  4: "16px", // md
  5: "20px",
  6: "24px", // lg
  8: "32px", // xl
  10: "40px",
  12: "48px", // 2xl
  16: "64px", // 3xl
} as const;

// Shadow Tokens
export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
  card: "0 1px 3px rgba(0, 0, 0, 0.1)",
  cardHover: "0 4px 6px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px rgba(0, 0, 0, 0.1)",
} as const;

// Border Radius Tokens
export const borderRadius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  full: "9999px",
} as const;

// Transition Tokens
export const transitions = {
  fast: "150ms ease-out",
  normal: "200ms ease-out",
  slow: "300ms ease-out",
} as const;

// Breakpoint Tokens
export const breakpoints = {
  sm: "640px", // Mobile landscape / small tablet
  md: "768px", // Tablet
  lg: "1024px", // Desktop
  xl: "1280px", // Large desktop
} as const;

// Component-specific tokens
export const components = {
  button: {
    minHeight: "44px", // Touch target
    borderRadius: borderRadius.md,
  },
  input: {
    minHeight: "44px", // Touch target
    borderRadius: borderRadius.md,
    padding: {
      x: spacing[3],
      y: spacing[2],
    },
  },
  card: {
    borderRadius: borderRadius.md,
    padding: spacing[4],
    shadow: shadows.card,
    shadowHover: shadows.cardHover,
  },
  dialog: {
    sizes: {
      sm: "384px",
      md: "448px",
      lg: "512px",
    },
    borderRadius: borderRadius.lg,
  },
} as const;

// Z-index scale
export const zIndex = {
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  modalBackdrop: 40,
  modal: 50,
  popover: 60,
  tooltip: 70,
} as const;
