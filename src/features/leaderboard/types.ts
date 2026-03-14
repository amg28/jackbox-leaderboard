import type { ButtonProps } from "@mui/material";

export type Player = {
  id: number;
  name: string;
  score: number;
};

export type HistoryEntry = {
  id: number;
  playerName: string;
  points: number;
  timestamp: string;
};

export type PointOption = {
  label: string;
  value: number;
  variant: NonNullable<ButtonProps["variant"]>;
  color: NonNullable<ButtonProps["color"]>;
};
