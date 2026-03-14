import { Box, Card, CardContent, CardHeader, Chip, Stack, Typography } from "@mui/material";
import { surfaceCardSx } from "../styles";
import type { HistoryEntry } from "../types";

type RecentPointsCardProps = {
  history: HistoryEntry[];
};

export function RecentPointsCard({ history }: RecentPointsCardProps) {
  return (
    <Card elevation={0} sx={surfaceCardSx}>
      <CardHeader title="Recent points" />
      <CardContent>
        {history.length === 0 ? (
          <Box
            sx={(theme) => ({
              bgcolor: theme.appColors.historyRowBackground,
              borderRadius: 2.5,
              p: 2,
              color: "text.secondary",
              border: `1px solid ${theme.appColors.historyRowBorder}`,
            })}
          >
            <Typography variant="body2">No points added yet.</Typography>
          </Box>
        ) : (
          <Stack spacing={1}>
            {history.slice(0, 8).map((entry) => (
              <Box
                key={entry.id}
                sx={(theme) => ({
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: theme.appColors.historyRowBackground,
                  borderRadius: 2,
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
                <Chip label={`+${entry.points}`} variant="outlined" />
              </Box>
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
