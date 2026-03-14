import { createTheme } from "@mui/material/styles";

const darkAppColors = {
  pageOverlayStart: "#1F2937",
  pageOverlayMid: "#243447",
  pageOverlayEnd: "#1F2937",
  pageBackgroundImage: "/bg-dark.png",
  pageHighlightPrimary: "rgba(255, 255, 255, 0.12)",
  pageHighlightSecondary: "rgba(46, 211, 183, 0.25)",
  pageHighlightTertiary: "rgba(255, 200, 87, 0.15)",
  pagePatternOpacity: 0.06,
  surfaceOverlay: "rgba(255, 255, 255, 0.05)",
  hoverSurface: "rgba(20, 184, 166, 0.08)",
  activeSurface: "rgba(20, 184, 166, 0.16)",
  controlHeight: 42,
  topButtonRadius: "10px",
  title: "#F1F5F9",
  subtitle: "#CBD5E1",
  logoBackground: "rgba(255, 255, 255, 0.05)",
  logoBorder: "#3A4A63",
  logoShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
  resetButtonText: "#CBD5E1",
  resetButtonBorder: "#415471",
  resetButtonBackground: "rgba(255, 255, 255, 0.03)",
  resetButtonHoverBorder: "#2ED3B7",
  resetButtonHoverBackground: "rgba(46, 211, 183, 0.12)",
  clearButtonBackground: "#FFC857",
  clearButtonHoverBackground: "#E8B746",
  celebrateButtonBackground: "#2ED3B7",
  celebrateButtonHoverBackground: "#21BFA5",
  topButtonShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
  pointPrimaryBackground: "#2ED3B7",
  pointPrimaryHoverBackground: "#21BFA5",
  pointSecondaryBackground: "#14B8A6",
  pointSecondaryHoverBackground: "#0F9E8F",
  pointOutlineText: "#60A5FA",
  pointOutlineBorder: "rgba(96, 165, 250, 0.45)",
  pointOutlineHoverBackground: "rgba(96, 165, 250, 0.2)",
  cardBackground: "#2F3E53",
  cardBorder: "#3A4A63",
  cardShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
  playerRowBackground: "#334155",
  playerRowBorder: "#3A4A63",
  subtleButtonText: "#94A3B8",
  subtleButtonHoverBackground: "rgba(255, 255, 255, 0.06)",
  leaderboardGold: "#FACC15",
  leaderboardSilver: "#CBD5F5",
  leaderboardBronze: "#D97706",
  leaderboardFirstBackground: "linear-gradient(90deg, rgba(250,204,21,0.15), rgba(250,204,21,0.05))",
  leaderboardSecondBackground: "linear-gradient(90deg, rgba(203,213,245,0.16), rgba(203,213,245,0.06))",
  leaderboardThirdBackground: "linear-gradient(90deg, rgba(217,119,6,0.16), rgba(217,119,6,0.06))",
  leaderboardFirstText: "#FACC15",
  leaderboardSecondText: "#CBD5F5",
  leaderboardThirdText: "#D97706",
  leaderboardFirstOutline: "rgba(250, 204, 21, 0.32)",
  leaderboardDefault: "#334155",
  leaderboardRowBorder: "#3A4A63",
  leaderboardRowHover: "rgba(255, 255, 255, 0.06)",
  leaderboardRankIconBackground: "rgba(255, 255, 255, 0.05)",
  leaderboardRankIconBorder: "#415471",
  historyRowBackground: "#334155",
  historyRowBorder: "#3A4A63",
  modalBackground: "#243447",
  modalSecondaryText: "#CBD5E1",
  modalFallbackBackground: "rgba(255, 255, 255, 0.05)",
  modalFallbackBorder: "#415471",
  modalPrizeBorder: "#3A4A63",
  modalPrizeShadow: "0 4px 12px rgba(0, 0, 0, 0.35)",
  winnerGlowSoft: "rgba(250, 204, 21, 0.4)",
  winnerGlowStrong: "rgba(250, 204, 21, 0.9)",
  scorePlus5: "#22C55E",
  scorePlus3: "#14B8A6",
  scorePlus1: "#60A5FA",
  scoreMinus1: "#FBBF24",
  scoreMinus3: "#FB923C",
  scoreMinus5: "#EF4444",
  scorePlus5Tint: "rgba(34, 197, 94, 0.15)",
  scorePlus3Tint: "rgba(20, 184, 166, 0.15)",
  scorePlus1Tint: "rgba(96, 165, 250, 0.15)",
  scoreMinus1Tint: "rgba(251, 191, 36, 0.15)",
  scoreMinus3Tint: "rgba(251, 146, 60, 0.15)",
  scoreMinus5Tint: "rgba(239, 68, 68, 0.15)",
  scorePlus5Border: "rgba(34, 197, 94, 0.45)",
  scorePlus3Border: "rgba(20, 184, 166, 0.45)",
  scorePlus1Border: "rgba(96, 165, 250, 0.45)",
  scoreMinus1Border: "rgba(251, 191, 36, 0.45)",
  scoreMinus3Border: "rgba(251, 146, 60, 0.45)",
  scoreMinus5Border: "rgba(239, 68, 68, 0.45)",
  scoreHoverOverlay: "rgba(255, 255, 255, 0.08)",
  inputBorder: "#415471",
  focusBorder: "#2ED3B7",
  focusGlow: "0 0 0 3px rgba(46, 211, 183, 0.25)",
  confetti: ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"] as const,
} as const;

type WidenLiteral<T> =
  T extends string ? string
  : T extends number ? number
  : T extends readonly (infer U)[] ? readonly U[]
  : T extends object ? { [K in keyof T]: WidenLiteral<T[K]> }
  : T;

type AppColors = WidenLiteral<typeof darkAppColors>;
export type ThemeMode = "light" | "dark";

const lightAppColors: AppColors = {
  pageOverlayStart: "#E9EEF5",
  pageOverlayMid: "#DCE6F2",
  pageOverlayEnd: "#DCE6F2",
  pageBackgroundImage: "/bg-light.png",
  pageHighlightPrimary: "rgba(15, 23, 42, 0.08)",
  pageHighlightSecondary: "rgba(14, 165, 164, 0.1)",
  pageHighlightTertiary: "rgba(245, 158, 11, 0.1)",
  pagePatternOpacity: 0.12,
  surfaceOverlay: "rgba(255, 255, 255, 0)",
  hoverSurface: "rgba(14, 165, 164, 0.08)",
  activeSurface: "rgba(14, 165, 164, 0.16)",
  controlHeight: 42,
  topButtonRadius: "10px",
  title: "#111827",
  subtitle: "#374151",
  logoBackground: "rgba(255, 255, 255, 0.9)",
  logoBorder: "#E5E7EB",
  logoShadow: "0 10px 20px rgba(0, 0, 0, 0.06)",
  resetButtonText: "#374151",
  resetButtonBorder: "#E5E7EB",
  resetButtonBackground: "#F1F5F9",
  resetButtonHoverBorder: "#0EA5A4",
  resetButtonHoverBackground: "rgba(14, 165, 164, 0.08)",
  clearButtonBackground: "#EF4444",
  clearButtonHoverBackground: "#DC2626",
  celebrateButtonBackground: "#0EA5A4",
  celebrateButtonHoverBackground: "#028C8C",
  topButtonShadow: "0 10px 20px rgba(0, 0, 0, 0.06)",
  pointPrimaryBackground: "#0EA5A4",
  pointPrimaryHoverBackground: "#028C8C",
  pointSecondaryBackground: "#0EA5A4",
  pointSecondaryHoverBackground: "#028C8C",
  pointOutlineText: "#2563EB",
  pointOutlineBorder: "rgba(37, 99, 235, 0.35)",
  pointOutlineHoverBackground: "rgba(96, 165, 250, 0.18)",
  cardBackground: "rgba(255,255,255,0.85)",
  cardBorder: "rgba(255,255,255,0.4)",
  cardShadow: "0 12px 24px rgba(0, 0, 0, 0.08)",
  playerRowBackground: "#F8FAFC",
  playerRowBorder: "#E5E7EB",
  subtleButtonText: "#6B7280",
  subtleButtonHoverBackground: "rgba(14, 165, 164, 0.08)",
  leaderboardGold: "#92400E",
  leaderboardSilver: "#374151",
  leaderboardBronze: "#9A3412",
  leaderboardFirstBackground: "#FEF9C3",
  leaderboardSecondBackground: "#F1F5F9",
  leaderboardThirdBackground: "#F5E7DA",
  leaderboardFirstText: "#92400E",
  leaderboardSecondText: "#374151",
  leaderboardThirdText: "#9A3412",
  leaderboardFirstOutline: "#FACC15",
  leaderboardDefault: "#FFFFFF",
  leaderboardRowBorder: "#E5E7EB",
  leaderboardRowHover: "#F1F5F9",
  leaderboardRankIconBackground: "rgba(255, 255, 255, 0.88)",
  leaderboardRankIconBorder: "#E5E7EB",
  historyRowBackground: "#F1F5F9",
  historyRowBorder: "#E5E7EB",
  modalBackground: "rgba(255, 255, 255, 0.92)",
  modalSecondaryText: "#374151",
  modalFallbackBackground: "#F1F5F9",
  modalFallbackBorder: "#D1D5DB",
  modalPrizeBorder: "#E5E7EB",
  modalPrizeShadow: "0 10px 20px rgba(0, 0, 0, 0.12)",
  winnerGlowSoft: "rgba(14, 165, 164, 0.25)",
  winnerGlowStrong: "rgba(14, 165, 164, 0.65)",
  scorePlus5: "#15803D",
  scorePlus3: "#047857",
  scorePlus1: "#0369A1",
  scoreMinus1: "#B45309",
  scoreMinus3: "#C2410C",
  scoreMinus5: "#B91C1C",
  scorePlus5Tint: "#DCFCE7",
  scorePlus3Tint: "#D1FAE5",
  scorePlus1Tint: "#E0F2FE",
  scoreMinus1Tint: "#FEF3C7",
  scoreMinus3Tint: "#FED7AA",
  scoreMinus5Tint: "#FEE2E2",
  scorePlus5Border: "#BBF7D0",
  scorePlus3Border: "#A7F3D0",
  scorePlus1Border: "#BAE6FD",
  scoreMinus1Border: "#FDE68A",
  scoreMinus3Border: "#FDBA74",
  scoreMinus5Border: "#FECACA",
  scoreHoverOverlay: "rgba(15, 23, 42, 0.02)",
  inputBorder: "#E5E7EB",
  focusBorder: "#0EA5A4",
  focusGlow: "0 0 0 3px rgba(14, 165, 164, 0.25)",
  confetti: ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"],
};

declare module "@mui/material/styles" {
  interface Theme {
    appColors: AppColors;
  }

  interface ThemeOptions {
    appColors?: Partial<AppColors>;
  }
}

export function createAppTheme(mode: ThemeMode = "dark") {
  const isDark = mode === "dark";
  const appColors = isDark ? darkAppColors : lightAppColors;

  return createTheme({
    palette: isDark
      ? {
          mode: "dark",
          primary: { main: "#2ED3B7", dark: "#21BFA5", contrastText: "#0A1E1A" },
          secondary: { main: "#FFC857", contrastText: "#2A200B" },
          success: { main: "#22C55E" },
          info: { main: "#60A5FA" },
          warning: { main: "#FBBF24" },
          error: { main: "#EF4444" },
          background: {
            default: "#1F2937",
            paper: "#2F3E53",
          },
          text: {
            primary: "#F1F5F9",
            secondary: "#CBD5E1",
            disabled: "#64748B",
          },
          divider: "#3A4A63",
        }
      : {
          mode: "light",
          primary: { main: "#0EA5A4", dark: "#028C8C", contrastText: "#FFFFFF" },
          secondary: { main: "#F59E0B", contrastText: "#FFFFFF" },
          success: { main: "#22C55E" },
          info: { main: "#60A5FA" },
          warning: { main: "#FBBF24" },
          error: { main: "#EF4444" },
          background: {
            default: "#E9EEF5",
            paper: "#FFFFFF",
          },
          text: {
            primary: "#111827",
            secondary: "#374151",
            disabled: "#9CA3AF",
          },
          divider: "#D1D5DB",
        },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      h4: {
        fontWeight: 700,
        letterSpacing: 0.2,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "*, *::before, *::after": {
            boxSizing: "border-box",
          },
          "html, body, #root": {
            margin: 0,
            minHeight: "100%",
          },
          body: {
            fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
            backgroundColor: isDark ? "#1F2937" : "#E9EEF5",
            color: isDark ? "#F1F5F9" : "#111827",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            borderRadius: "10px",
            fontWeight: 700,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "#F1F5F9",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: appColors.inputBorder,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark ? "#5C728F" : "#CBD5E1",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: appColors.focusBorder,
            },
            "&.Mui-focused": {
              boxShadow: appColors.focusGlow,
            },
          },
          input: {
            color: isDark ? "#F1F5F9" : "#111827",
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: isDark ? "#CBD5E1" : "#374151",
            "&.Mui-focused": {
              color: isDark ? "#2ED3B7" : "#0EA5A4",
            },
          },
        },
      },
      MuiCardHeader: {
        styleOverrides: {
          title: {
            color: isDark ? "#F1F5F9" : "#111827",
            fontWeight: 700,
          },
        },
      },
    },
    appColors,
  });
}

export const appTheme = createAppTheme("dark");
