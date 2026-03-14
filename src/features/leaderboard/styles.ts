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
    backgroundImage: `linear-gradient(140deg, ${theme.appColors.pageOverlayStart} 0%, ${theme.appColors.pageOverlayMid} 52%, ${theme.appColors.pageOverlayEnd} 100%), url("/bg.png")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    zIndex: -1,
    background: `radial-gradient(circle at 14% 12%, ${theme.appColors.pageHighlightPrimary}, transparent 34%), radial-gradient(circle at 82% 78%, ${theme.appColors.pageHighlightSecondary}, transparent 40%)`,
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
  borderRadius: 3,
  bgcolor: theme.appColors.cardBackground,
  backdropFilter: "blur(7px)",
  border: `1px solid ${theme.appColors.cardBorder}`,
  boxShadow: theme.appColors.cardShadow,
});
