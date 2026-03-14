import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Stack,
  TextField,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { POINT_OPTIONS } from "../constants";
import { surfaceCardSx } from "../styles";
import type { Player } from "../types";

type PlayersCardProps = {
  players: Player[];
  selectedPlayerId: number | null;
  newPlayerName: string;
  onNewPlayerNameChange: (name: string) => void;
  onAddPlayer: () => void;
  onUpdatePlayerName: (id: number, name: string) => void;
  onAddPoints: (id: number, points: number) => void;
  onRemovePlayer: (id: number) => void;
  onSelectPlayer: (id: number) => void;
};

function getPointButtonSx(theme: Theme, value: number) {
  if (value === 5) {
    return {
      color: theme.appColors.scorePlus5,
      borderColor: theme.appColors.scorePlus5Border,
      bgcolor: theme.appColors.scorePlus5Tint,
      "&:hover": {
        bgcolor: theme.appColors.scorePlus5Tint,
        borderColor: theme.appColors.scorePlus5,
        boxShadow: `inset 0 0 0 999px ${theme.appColors.scoreHoverOverlay}`,
      },
    };
  }

  if (value === 3) {
    return {
      color: theme.appColors.scorePlus3,
      borderColor: theme.appColors.scorePlus3Border,
      bgcolor: theme.appColors.scorePlus3Tint,
      "&:hover": {
        bgcolor: theme.appColors.scorePlus3Tint,
        borderColor: theme.appColors.scorePlus3,
        boxShadow: `inset 0 0 0 999px ${theme.appColors.scoreHoverOverlay}`,
      },
    };
  }

  if (value === 1) {
    return {
      color: theme.appColors.scorePlus1,
      borderColor: theme.appColors.scorePlus1Border,
      bgcolor: theme.appColors.scorePlus1Tint,
      "&:hover": {
        bgcolor: theme.appColors.scorePlus1Tint,
        borderColor: theme.appColors.scorePlus1,
        boxShadow: `inset 0 0 0 999px ${theme.appColors.scoreHoverOverlay}`,
      },
    };
  }

  if (value === -1) {
    return {
      color: theme.appColors.scoreMinus1,
      borderColor: theme.appColors.scoreMinus1Border,
      bgcolor: theme.appColors.scoreMinus1Tint,
      "&:hover": {
        bgcolor: theme.appColors.scoreMinus1Tint,
        borderColor: theme.appColors.scoreMinus1,
        boxShadow: `inset 0 0 0 999px ${theme.appColors.scoreHoverOverlay}`,
      },
    };
  }

  if (value === -3) {
    return {
      color: theme.appColors.scoreMinus3,
      borderColor: theme.appColors.scoreMinus3Border,
      bgcolor: theme.appColors.scoreMinus3Tint,
      "&:hover": {
        bgcolor: theme.appColors.scoreMinus3Tint,
        borderColor: theme.appColors.scoreMinus3,
        boxShadow: `inset 0 0 0 999px ${theme.appColors.scoreHoverOverlay}`,
      },
    };
  }

  return {
    color: theme.appColors.scoreMinus5,
    borderColor: theme.appColors.scoreMinus5Border,
    bgcolor: theme.appColors.scoreMinus5Tint,
    "&:hover": {
      bgcolor: theme.appColors.scoreMinus5Tint,
      borderColor: theme.appColors.scoreMinus5,
      boxShadow: `inset 0 0 0 999px ${theme.appColors.scoreHoverOverlay}`,
    },
  };
}

export function PlayersCard({
  players,
  selectedPlayerId,
  newPlayerName,
  onNewPlayerNameChange,
  onAddPlayer,
  onUpdatePlayerName,
  onAddPoints,
  onRemovePlayer,
  onSelectPlayer,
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
              borderRadius: "10px",
              bgcolor: theme.appColors.pointPrimaryBackground,
              color: theme.palette.primary.contrastText,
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
              onClick={() => onSelectPlayer(player.id)}
              onFocusCapture={() => onSelectPlayer(player.id)}
              sx={(theme) => ({
                border: "1px solid",
                borderColor:
                  selectedPlayerId === player.id
                    ? theme.appColors.pointPrimaryBackground
                    : theme.appColors.playerRowBorder,
                borderRadius: "16px",
                p: 1.5,
                bgcolor:
                  selectedPlayerId === player.id
                    ? theme.appColors.activeSurface
                    : theme.appColors.playerRowBackground,
                boxShadow:
                  selectedPlayerId === player.id
                    ? `0 0 0 2px ${theme.appColors.focusBorder}`
                    : "none",
                transition: "background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease",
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
                    variant="outlined"
                    sx={(theme) => ({
                      height: theme.appColors.controlHeight,
                      fontWeight: 700,
                      color: theme.appColors.celebrateButtonBackground,
                      borderColor: "rgba(46, 211, 183, 0.45)",
                      bgcolor: "rgba(46, 211, 183, 0.15)",
                      "& .MuiChip-label": {
                        px: 1.6,
                      },
                    })}
                  />
                </Stack>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "stretch", sm: "center" }}
                  spacing={1.2}
                >
                  <ButtonGroup
                    size="small"
                    aria-label={`point options for ${player.name}`}
                    sx={{
                      flexWrap: "wrap",
                      width: "fit-content",
                      "& .MuiButtonGroup-grouped": {
                        minWidth: 52,
                        px: 1.2,
                        borderRadius: "10px !important",
                        borderWidth: "1px !important",
                        boxShadow: "none",
                      },
                    }}
                  >
                    {POINT_OPTIONS.map((option) => (
                      <Button
                        key={option.value}
                        variant="outlined"
                        color="inherit"
                        onClick={() => onAddPoints(player.id, option.value)}
                        sx={(theme) => ({
                          fontWeight: 700,
                          ...getPointButtonSx(theme, option.value),
                        })}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </ButtonGroup>

                  <Button
                    color="inherit"
                    variant="text"
                    startIcon={<DeleteOutlineIcon />}
                    onClick={() => onRemovePlayer(player.id)}
                    sx={(theme) => ({
                      alignSelf: { xs: "flex-start", sm: "center" },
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
