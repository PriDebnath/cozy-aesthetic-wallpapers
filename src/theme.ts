
const brandColor = "#E88EAD";
const brandTextColor = "#8F3D5B";

export const theme = {
  colors: {
    surface: "#FFF8FA",
    onSurface: "#33232A",

    surfaceSecondary: "#FFFFFF",
    onSurfaceSecondary: "#59434D",

    surfaceTertiary: "#FCEEF3",
    onSurfaceTertiary: "#80616E",

    surfaceInverse: "#49313C",
    onSurfaceInverse: "#FFFFFF",

    brand: brandColor,
    brandPrimary: brandColor,
    onBrandPrimary: "#FFFFFF",

    brandSecondary: "#F4B8CC",
    onBrandSecondary: "#71374E",

    brandTertiary: "#FCE5ED",
    onBrandTertiary: brandTextColor,

    success: "#65A98A",
    warning: "#E9AC62",
    error: "#E47787",
    info: "#83A9D6",

    border: "#F2DCE5",
    borderStrong: "#E8C5D3",
    divider: "#F5E6EC",

    muted: "#A58C97",

    brandColor,
    brandTextColor,

    brandWarningBg: "#FFF1DA",
    brandWarningText: "#C58A3D",

    brandSuccessBg: "#E5F4EC",
    brandSuccessText: "#438465",

    brandErrorBg: "#FCE5E9",
    brandErrorText: "#D65D75",
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    xxxl: 48,
  },

  radius: {
    xs: 2,
    sm: 6,
    md: 12,
    lg: 20,
    xl: 24,
    pill: 999,
  },

  font: {
    xs: 8,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  shadow: {
    card: {
      shadowColor: "#B76B89",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },

    lifted: {
      shadowColor: "#B76B89",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 5,
    },
  },
};

export type Theme = typeof theme;
