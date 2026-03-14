import { Box, Card, CardContent, CardHeader, Chip, Stack, Typography } from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { surfaceCardSx } from "../styles";
import type { HistoryEntry } from "../types";

type RecentPointsCardProps = {
  history: HistoryEntry[];
};

function getHistoryChipSx(theme: Theme, points: number) {
  if (points >= 5) {
    return {
      color: theme.appColors.scorePlus5,
      borderColor: theme.appColors.scorePlus5Border,
      bgcolor: theme.appColors.scorePlus5Tint,
    };
  }

  if (points >= 3) {
    return {
      color: theme.appColors.scorePlus3,
      borderColor: theme.appColors.scorePlus3Border,
      bgcolor: theme.appColors.scorePlus3Tint,
    };
  }

  if (points > 0) {
    return {
      color: theme.appColors.scorePlus1,
      borderColor: theme.appColors.scorePlus1Border,
      bgcolor: theme.appColors.scorePlus1Tint,
    };
  }

  if (points <= -5) {
    return {
      color: theme.appColors.scoreMinus5,
      borderColor: theme.appColors.scoreMinus5Border,
      bgcolor: theme.appColors.scoreMinus5Tint,
    };
  }

  if (points <= -3) {
    return {
      color: theme.appColors.scoreMinus3,
      borderColor: theme.appColors.scoreMinus3Border,
      bgcolor: theme.appColors.scoreMinus3Tint,
    };
  }

  return {
    color: theme.appColors.scoreMinus1,
    borderColor: theme.appColors.scoreMinus1Border,
    bgcolor: theme.appColors.scoreMinus1Tint,
  };
}

export function RecentPointsCard({ history }: RecentPointsCardProps) {
  return (
    <Card elevation={0} sx={surfaceCardSx}>
      <CardHeader title="Recent points" />
      <CardContent>
        {history.length === 0 ? (
          <Box
            sx={(theme) => ({
              bgcolor: theme.appColors.historyRowBackground,
              borderRadius: "16px",
              p: 2,
              color: "text.secondary",
              border: `1px solid ${theme.appColors.historyRowBorder}`,
            })}
          >
            <Typography variant="body2">No points added yet.</Typography>
          </Box>
        ) : (
          <Box
            sx={{
              maxHeight: 220,
              overflowY: "auto",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            <Stack spacing={1}>
              {history.map((entry) => (
                <Box
                  key={entry.id}
                  sx={(theme) => ({
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    bgcolor: theme.appColors.historyRowBackground,
                    borderRadius: "12px",
                    p: 1.2,
                    border: `1px solid ${theme.appColors.historyRowBorder}`,
                  })}
                >
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      {entry.playerName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {entry.timestamp}
                    </Typography>
                  </Box>
                  <Chip
                    label={`${entry.points > 0 ? "+" : ""}${entry.points}`}
                    variant="outlined"
                    sx={(theme) => ({
                      fontWeight: 700,
                      ...getHistoryChipSx(theme, entry.points),
                    })}
                  />
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
