import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import { Box, Card, CardContent, CardHeader, Stack, Typography } from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { surfaceCardSx } from "../styles";
import type { Player } from "../types";

type LeaderboardCardProps = {
  sortedPlayers: Player[];
};

function getRankIcon(index: number) {
  if (index === 0) return <WorkspacePremiumIcon fontSize="small" />;
  if (index === 1) return <EmojiEventsIcon fontSize="small" />;
  if (index === 2) return <MilitaryTechIcon fontSize="small" />;
  return `#${index + 1}`;
}

function getLeaderboardRowColor(theme: Theme, index: number) {
  if (index === 0) return theme.appColors.leaderboardGold;
  if (index === 1) return theme.appColors.leaderboardSilver;
  if (index === 2) return theme.appColors.leaderboardBronze;
  return theme.appColors.leaderboardDefault;
}

export function LeaderboardCard({ sortedPlayers }: LeaderboardCardProps) {
  return (
    <Card elevation={0} sx={surfaceCardSx}>
      <CardHeader
        title={
          <Stack direction="row" spacing={1} alignItems="center">
            <EmojiEventsIcon fontSize="small" />
            <span>Leaderboard</span>
          </Stack>
        }
      />
      <CardContent>
        <Stack spacing={1.2}>
          {sortedPlayers.map((player, index) => (
            <Box
              key={player.id}
              sx={(theme) => ({
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 1.5,
                borderRadius: 2.5,
                bgcolor: getLeaderboardRowColor(theme, index),
                border: `1px solid ${theme.appColors.leaderboardRowBorder}`,
              })}
            >
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box
                  sx={(theme) => ({
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    bgcolor: theme.appColors.leaderboardRankIconBackground,
                    display: "grid",
                    placeItems: "center",
                    border: `1px solid ${theme.appColors.leaderboardRankIconBorder}`,
                  })}
                >
                  {getRankIcon(index)}
                </Box>
                <Box>
                  <Typography fontWeight={600}>{player.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Rank {index + 1}
                  </Typography>
                </Box>
              </Stack>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {player.score}
              </Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
