import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Stack,
  TextField,
} from "@mui/material";
import { POINT_OPTIONS } from "../constants";
import { surfaceCardSx } from "../styles";
import type { Player } from "../types";

type PlayersCardProps = {
  players: Player[];
  newPlayerName: string;
  onNewPlayerNameChange: (name: string) => void;
  onAddPlayer: () => void;
  onUpdatePlayerName: (id: number, name: string) => void;
  onAddPoints: (id: number, points: number) => void;
  onRemovePlayer: (id: number) => void;
};

export function PlayersCard({
  players,
  newPlayerName,
  onNewPlayerNameChange,
  onAddPlayer,
  onUpdatePlayerName,
  onAddPoints,
  onRemovePlayer,
}: PlayersCardProps) {
  return (
    <Card elevation={0} sx={surfaceCardSx}>
      <CardHeader title="Players" />
      <CardContent>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} mb={2} alignItems="stretch">
          <TextField
            value={newPlayerName}
            onChange={(event) => onNewPlayerNameChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onAddPlayer();
            }}
            placeholder="Add player name"
            size="small"
            fullWidth
            sx={(theme) => ({
              "& .MuiInputBase-root": {
                height: theme.appColors.controlHeight,
              },
            })}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={onAddPlayer}
            sx={(theme) => ({
              height: theme.appColors.controlHeight,
              minHeight: theme.appColors.controlHeight,
              minWidth: 150,
              px: 2.5,
              flexShrink: 0,
              whiteSpace: "nowrap",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.2,
              bgcolor: theme.appColors.pointPrimaryBackground,
              "&:hover": {
                bgcolor: theme.appColors.pointPrimaryHoverBackground,
              },
            })}
          >
            Add player
          </Button>
        </Stack>

        <Stack spacing={1.5}>
          {players.map((player) => (
            <Box
              key={player.id}
              sx={(theme) => ({
                border: "1px solid",
                borderColor: theme.appColors.playerRowBorder,
                borderRadius: 2.5,
                p: 1.5,
                bgcolor: theme.appColors.playerRowBackground,
              })}
            >
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <TextField
                    value={player.name}
                    onChange={(event) => onUpdatePlayerName(player.id, event.target.value)}
                    size="small"
                    fullWidth
                    sx={(theme) => ({
                      "& .MuiInputBase-root": {
                        height: theme.appColors.controlHeight,
                      },
                    })}
                  />
                  <Chip
                    label={`${player.score} pts`}
                    color="primary"
                    variant="filled"
                    sx={(theme) => ({
                      height: theme.appColors.controlHeight,
                      fontWeight: 700,
                      "& .MuiChip-label": {
                        px: 1.6,
                      },
                    })}
                  />
                </Stack>

                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1}>
                    {POINT_OPTIONS.map((option) => (
                      <Button
                        key={option.value}
                        variant={option.variant}
                        color={option.color}
                        onClick={() => onAddPoints(player.id, option.value)}
                        sx={(theme) => {
                          if (option.value === 5) {
                            return {
                              minWidth: 64,
                              minHeight: 38,
                              borderRadius: 2,
                              bgcolor: theme.appColors.pointPrimaryBackground,
                              "&:hover": {
                                bgcolor: theme.appColors.pointPrimaryHoverBackground,
                              },
                            };
                          }

                          if (option.value === 3) {
                            return {
                              minWidth: 64,
                              minHeight: 38,
                              borderRadius: 2,
                              bgcolor: theme.appColors.pointSecondaryBackground,
                              "&:hover": {
                                bgcolor: theme.appColors.pointSecondaryHoverBackground,
                              },
                            };
                          }

                          return {
                            minWidth: 64,
                            minHeight: 38,
                            borderRadius: 2,
                            color: theme.appColors.pointOutlineText,
                            borderColor: theme.appColors.pointOutlineBorder,
                            "&:hover": {
                              borderColor: theme.appColors.pointOutlineBorder,
                              bgcolor: theme.appColors.pointOutlineHoverBackground,
                            },
                          };
                        }}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </Stack>

                  <Button
                    color="inherit"
                    variant="text"
                    startIcon={<DeleteOutlineIcon />}
                    onClick={() => onRemovePlayer(player.id)}
                    sx={(theme) => ({
                      color: theme.appColors.subtleButtonText,
                      "&:hover": { bgcolor: theme.appColors.subtleButtonHoverBackground },
                    })}
                  >
                    Remove
                  </Button>
                </Stack>
              </Stack>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
