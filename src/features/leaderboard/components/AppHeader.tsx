import CelebrationIcon from "@mui/icons-material/Celebration";
import ReplayIcon from "@mui/icons-material/Replay";
import { Box, Button, Stack, Typography } from "@mui/material";
import logoImage from "/logo.png";

type AppHeaderProps = {
  hasWinner: boolean;
  onCelebrateWinner: () => void;
  onResetScores: () => void;
  onClearAllData: () => void;
};

export function AppHeader({
  hasWinner,
  onCelebrateWinner,
  onResetScores,
  onClearAllData,
}: AppHeaderProps) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      alignItems={{ xs: "flex-start", md: "center" }}
      justifyContent="space-between"
      spacing={2}
      mb={3}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Box
          component="img"
          src={logoImage}
          alt="Jackbox Games logo"
          sx={(theme) => ({
            width: { xs: 50, md: 66 },
            height: { xs: 50, md: 66 },
            objectFit: "contain",
            borderRadius: "10px",
            bgcolor: theme.appColors.logoBackground,
            p: 0.6,
            boxShadow: theme.appColors.logoShadow,
            border: `1px solid ${theme.appColors.logoBorder}`,
          })}
        />
        <Box>
          <Typography
            variant="h4"
            sx={(theme) => ({
              color: theme.appColors.title,
              textShadow: theme.palette.mode === "light" ? "none" : "0 2px 10px rgba(0, 0, 0, 0.45)",
            })}
          >
            Jackbox Leaderboard
          </Typography>
          <Typography variant="body2" sx={(theme) => ({ color: theme.appColors.subtitle })}>
            Scores are automatically saved in your browser.
          </Typography>
        </Box>
      </Stack>

      <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
        <Button
          size="small"
          color="primary"
          variant="contained"
          startIcon={<CelebrationIcon />}
          onClick={onCelebrateWinner}
          disabled={!hasWinner}
          sx={(theme) => ({
            minHeight: theme.appColors.controlHeight,
            borderRadius: theme.appColors.topButtonRadius,
            bgcolor: theme.appColors.celebrateButtonBackground,
            boxShadow: theme.appColors.topButtonShadow,
            color: theme.palette.primary.contrastText,
            "&:hover": {
              bgcolor: theme.appColors.celebrateButtonHoverBackground,
            },
          })}
        >
          Congratulate winner
        </Button>

        <Button
          variant="outlined"
          startIcon={<ReplayIcon />}
          onClick={onResetScores}
          sx={(theme) => ({
            minHeight: theme.appColors.controlHeight,
            borderRadius: theme.appColors.topButtonRadius,
            color: theme.appColors.resetButtonText,
            borderColor: theme.appColors.resetButtonBorder,
            bgcolor: theme.appColors.resetButtonBackground,
            boxShadow: theme.appColors.topButtonShadow,
            backdropFilter: "blur(4px)",
            "&:hover": {
              borderColor: theme.appColors.resetButtonHoverBorder,
              bgcolor: theme.appColors.resetButtonHoverBackground,
            },
          })}
        >
          Reset scores
        </Button>

        <Button
          variant="outlined"
          onClick={onClearAllData}
          sx={(theme) => ({
            minHeight: theme.appColors.controlHeight,
            borderRadius: theme.appColors.topButtonRadius,
            color: theme.appColors.resetButtonText,
            borderColor: theme.appColors.resetButtonBorder,
            bgcolor: theme.appColors.resetButtonBackground,
            boxShadow: theme.appColors.topButtonShadow,
            backdropFilter: "blur(4px)",
            "&:hover": {
              borderColor: theme.appColors.resetButtonHoverBorder,
              bgcolor: theme.appColors.resetButtonHoverBackground,
            },
          })}
        >
          Clear storage
        </Button>
      </Stack>
    </Stack>
  );
}
