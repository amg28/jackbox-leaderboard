import { useMemo } from "react";
import { Box, Button, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import secretPrizeImage from "/secret_prize.png";
import { confettiFall, createWinnerGlow, prizePop } from "../animations";
import type { Player } from "../types";

type WinnerDialogProps = {
  open: boolean;
  onClose: () => void;
  isCelebrating: boolean;
  celebrationRun: number;
  winner: Player | undefined;
};

export function WinnerDialog({
  open,
  onClose,
  isCelebrating,
  celebrationRun,
  winner,
}: WinnerDialogProps) {
  const theme = useTheme();
  const winnerGlow = useMemo(
    () => createWinnerGlow(theme.appColors.winnerGlowSoft, theme.appColors.winnerGlowStrong),
    [theme.appColors.winnerGlowSoft, theme.appColors.winnerGlowStrong]
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogContent
        sx={(currentTheme) => ({
          position: "relative",
          overflow: "hidden",
          bgcolor: currentTheme.appColors.modalBackground,
          color: currentTheme.palette.text.primary,
          py: 4,
          px: { xs: 2, sm: 4 },
          border: `1px solid ${currentTheme.appColors.cardBorder}`,
          borderRadius: "16px",
        })}
      >
        {isCelebrating && (
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
            }}
          >
            {Array.from({ length: 28 }).map((_, index) => (
              <Box
                key={`${celebrationRun}-${index}`}
                sx={{
                  position: "absolute",
                  top: -24,
                  left: `${(index * 13) % 100}%`,
                  width: 10,
                  height: 20,
                  borderRadius: 1,
                  bgcolor: theme.appColors.confetti[index % theme.appColors.confetti.length],
                  animation: `${confettiFall} ${2 + (index % 3) * 0.45}s linear forwards`,
                  animationDelay: `${(index % 7) * 0.08}s`,
                  transform: `rotate(${index * 19}deg)`,
                }}
              />
            ))}
          </Box>
        )}

        <Stack spacing={2} alignItems="center" textAlign="center">
          <Typography variant="h4" sx={{ fontWeight: 800, animation: `${winnerGlow} 1.5s ease-in-out infinite` }}>
            Congratulations, {winner?.name ?? "Winner"}!
          </Typography>

          <Typography variant="body1" sx={(currentTheme) => ({ color: currentTheme.appColors.modalSecondaryText })}>
            You win the secret prize with {winner?.score ?? 0} points.
          </Typography>

          {!winner ? (
            <Box
              sx={(currentTheme) => ({
                width: "100%",
                borderRadius: "16px",
                border: `1px dashed ${currentTheme.appColors.modalFallbackBorder}`,
                p: 2,
                bgcolor: currentTheme.appColors.modalFallbackBackground,
              })}
            >
              <Typography variant="body2">No winner found yet.</Typography>
            </Box>
          ) : (
            <Box
              component="img"
              src={secretPrizeImage}
              alt="Secret prize"
              sx={(currentTheme) => ({
                width: "100%",
                maxWidth: 420,
                borderRadius: "16px",
                border: `2px solid ${currentTheme.appColors.modalPrizeBorder}`,
                boxShadow: currentTheme.appColors.modalPrizeShadow,
                animation: `${prizePop} 0.7s ease-out`,
              })}
            />
          )}

          <Button
            variant="contained"
            onClick={onClose}
            sx={(theme) => ({
              bgcolor: theme.appColors.celebrateButtonBackground,
              color: theme.palette.primary.contrastText,
              "&:hover": {
                bgcolor: theme.appColors.celebrateButtonHoverBackground,
              },
            })}
          >
            Nice!
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
