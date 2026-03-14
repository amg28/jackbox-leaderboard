import type { Player, PointOption } from "./types";

export const STORAGE_KEY_PLAYERS = "jackbox_players";
export const STORAGE_KEY_HISTORY = "jackbox_history";

export const INITIAL_PLAYERS: Player[] = [
  { id: 1, name: "Player 1", score: 0 },
  { id: 2, name: "Player 2", score: 0 },
  { id: 3, name: "Player 3", score: 0 },
  { id: 4, name: "Player 4", score: 0 },
];

export const POINT_OPTIONS: PointOption[] = [
  { label: "+5", value: 5, variant: "contained", color: "primary" },
  { label: "+3", value: 3, variant: "contained", color: "secondary" },
  { label: "+1", value: 1, variant: "outlined", color: "inherit" },
  { label: "-1", value: -1, variant: "outlined", color: "error" },
  { label: "-3", value: -3, variant: "contained", color: "error" },
  { label: "-5", value: -5, variant: "contained", color: "error" },
];
