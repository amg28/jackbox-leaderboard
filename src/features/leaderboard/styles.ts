import type { SxProps, Theme } from "@mui/material/styles";

export const appShellSx: SxProps<Theme> = (theme) => ({
  minHeight: "100vh",
  position: "relative",
  isolation: "isolate",
  p: { xs: 2, md: 4 },
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -2,
    backgroundImage:
      theme.palette.mode === "light"
        ? `linear-gradient(135deg, ${theme.appColors.pageOverlayStart} 0%, ${theme.appColors.pageOverlayEnd} 100%), url("${theme.appColors.pageBackgroundImage}")`
        : `linear-gradient(135deg, ${theme.appColors.pageOverlayStart} 0%, ${theme.appColors.pageOverlayMid} 50%, ${theme.appColors.pageOverlayEnd} 100%), url("${theme.appColors.pageBackgroundImage}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundBlendMode: "overlay",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    backgroundImage: `${
      theme.palette.mode === "light"
        ? "radial-gradient(circle at center, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 60%), "
        : "radial-gradient(circle at center, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 60%), "
    }repeating-linear-gradient(45deg, ${theme.appColors.pageHighlightPrimary} 0 2px, transparent 2px 14px), radial-gradient(circle at 18% 20%, ${theme.appColors.pageHighlightSecondary}, transparent 36%), radial-gradient(circle at 84% 14%, ${theme.appColors.pageHighlightTertiary}, transparent 32%)`,
    opacity: theme.appColors.pagePatternOpacity,
    pointerEvents: "none",
  },
});

export const appContainerSx: SxProps<Theme> = {
  maxWidth: 1200,
  mx: "auto",
};

export const leaderboardGridSx: SxProps<Theme> = {
  display: "grid",
  gap: 3,
  gridTemplateColumns: { xs: "1fr", lg: "1.4fr 0.9fr" },
};

export const surfaceCardSx: SxProps<Theme> = (theme) => ({
  borderRadius: "16px",
  bgcolor: theme.appColors.cardBackground,
  backgroundImage:
    theme.palette.mode === "light"
      ? "none"
      : `linear-gradient(${theme.appColors.surfaceOverlay}, ${theme.appColors.surfaceOverlay})`,
  backdropFilter: theme.palette.mode === "light" ? "blur(12px)" : "blur(6px)",
  border: `1px solid ${theme.appColors.cardBorder}`,
  boxShadow: theme.appColors.cardShadow,
});
