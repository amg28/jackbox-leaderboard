import { createTheme } from "@mui/material/styles";

const appColors = {
  pageOverlayStart: "rgba(10, 24, 43, 0.72)",
  pageOverlayMid: "rgba(19, 56, 84, 0.55)",
  pageOverlayEnd: "rgba(9, 19, 34, 0.68)",
  pageHighlightPrimary: "rgba(255, 255, 255, 0.25)",
  pageHighlightSecondary: "rgba(130, 192, 223, 0.2)",
  controlHeight: 42,
  topButtonRadius: 999,
  title: "#e9f4ff",
  subtitle: "rgba(228, 241, 255, 0.9)",
  logoBackground: "rgba(255, 255, 255, 0.84)",
  logoBorder: "rgba(255, 255, 255, 0.4)",
  logoShadow: "0 10px 26px rgba(7, 20, 37, 0.28)",
  resetButtonText: "#e9f4ff",
  resetButtonBorder: "rgba(231, 245, 255, 0.65)",
  resetButtonBackground: "rgba(23, 53, 82, 0.28)",
  resetButtonHoverBorder: "rgba(231, 245, 255, 0.92)",
  resetButtonHoverBackground: "rgba(23, 53, 82, 0.45)",
  clearButtonBackground: "#8d4f6f",
  clearButtonHoverBackground: "#78405e",
  celebrateButtonBackground: "#2f7d75",
  celebrateButtonHoverBackground: "#26665f",
  topButtonShadow: "0 6px 14px rgba(10, 24, 43, 0.2)",
  pointPrimaryBackground: "#2f6f98",
  pointPrimaryHoverBackground: "#275f83",
  pointSecondaryBackground: "#3a7f7a",
  pointSecondaryHoverBackground: "#316a66",
  pointOutlineText: "#2d4a66",
  pointOutlineBorder: "rgba(68, 98, 128, 0.72)",
  pointOutlineHoverBackground: "rgba(102, 135, 166, 0.16)",
  cardBackground: "rgba(248, 252, 255, 0.89)",
  cardBorder: "rgba(121, 152, 186, 0.24)",
  cardShadow: "0 16px 36px rgba(6, 22, 37, 0.22)",
  playerRowBackground: "rgba(255, 255, 255, 0.68)",
  playerRowBorder: "rgba(104, 133, 161, 0.28)",
  subtleButtonText: "#53657a",
  subtleButtonHoverBackground: "rgba(128, 151, 174, 0.13)",
  leaderboardGold: "rgba(241, 221, 150, 0.86)",
  leaderboardSilver: "rgba(201, 215, 230, 0.85)",
  leaderboardBronze: "rgba(234, 203, 169, 0.85)",
  leaderboardDefault: "rgba(225, 236, 247, 0.72)",
  leaderboardRowBorder: "rgba(120, 150, 177, 0.24)",
  leaderboardRankIconBackground: "rgba(255, 255, 255, 0.86)",
  leaderboardRankIconBorder: "rgba(119, 150, 178, 0.26)",
  historyRowBackground: "rgba(225, 236, 247, 0.72)",
  historyRowBorder: "rgba(120, 150, 177, 0.22)",
  modalBackground: "#10263f",
  modalSecondaryText: "rgba(255, 255, 255, 0.82)",
  modalFallbackBackground: "rgba(225, 236, 247, 0.12)",
  modalFallbackBorder: "rgba(255, 255, 255, 0.4)",
  modalPrizeBorder: "rgba(255, 255, 255, 0.2)",
  modalPrizeShadow: "0 16px 34px rgba(0, 0, 0, 0.45)",
  winnerGlowSoft: "rgba(250, 204, 21, 0.4)",
  winnerGlowStrong: "rgba(250, 204, 21, 0.9)",
  confetti: ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"] as const,
} as const;

declare module "@mui/material/styles" {
  interface Theme {
    appColors: typeof appColors;
  }

  interface ThemeOptions {
    appColors?: Partial<typeof appColors>;
  }
}

export const appTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#2f6f98" },
    secondary: { main: "#3a7f7a" },
    success: { main: "#2f7d75" },
    error: { main: "#8d4f6f" },
    text: {
      primary: "#1f344a",
      secondary: "#4f657e",
    },
  },
  shape: {
    borderRadius: 14,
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
        },
      },
    },
  },
  appColors,
});
