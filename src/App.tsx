import { useEffect, useMemo, useState } from "react";
import { Box, Stack } from "@mui/material";
import {
  INITIAL_PLAYERS,
  STORAGE_KEY_HISTORY,
  STORAGE_KEY_PLAYERS,
} from "./features/leaderboard/constants";
import { AppHeader } from "./features/leaderboard/components/AppHeader";
import { LeaderboardCard } from "./features/leaderboard/components/LeaderboardCard";
import { PlayersCard } from "./features/leaderboard/components/PlayersCard";
import { RecentPointsCard } from "./features/leaderboard/components/RecentPointsCard";
import { WinnerDialog } from "./features/leaderboard/components/WinnerDialog";
import { appContainerSx, appShellSx, leaderboardGridSx } from "./features/leaderboard/styles";
import type { HistoryEntry, Player } from "./features/leaderboard/types";

function readStoredPlayers(): Player[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_PLAYERS);
    return saved ? (JSON.parse(saved) as Player[]) : INITIAL_PLAYERS;
  } catch {
    return INITIAL_PLAYERS;
  }
}

function readStoredHistory(): HistoryEntry[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
    return saved ? (JSON.parse(saved) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function App() {
  const [players, setPlayers] = useState<Player[]>(readStoredPlayers);
  const [history, setHistory] = useState<HistoryEntry[]>(readStoredHistory);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [prizeOpen, setPrizeOpen] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [celebrationRun, setCelebrationRun] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PLAYERS, JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (!isCelebrating) return;
    const timer = window.setTimeout(() => setIsCelebrating(false), 4200);
    return () => window.clearTimeout(timer);
  }, [isCelebrating]);

  const sortedPlayers = useMemo(() => {
    return [...players].sort((left, right) => {
      if (right.score !== left.score) return right.score - left.score;
      return left.name.localeCompare(right.name);
    });
  }, [players]);

  const winner = sortedPlayers[0];

  const addPoints = (id: number, points: number) => {
    const player = players.find((current) => current.id === id);

    setPlayers((prev) =>
      prev.map((current) =>
        current.id === id ? { ...current, score: current.score + points } : current
      )
    );

    setHistory((prev) => [
      {
        id: Date.now() + Math.floor(Math.random() * 1000),
        playerName: player?.name ?? "Unknown",
        points,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      ...prev,
    ]);
  };

  const addPlayer = () => {
    const name = newPlayerName.trim();
    if (!name) return;

    setPlayers((prev) => [...prev, { id: Date.now(), name, score: 0 }]);
    setNewPlayerName("");
  };

  const updatePlayerName = (id: number, name: string) => {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { ...player, name } : player))
    );
  };

  const removePlayer = (id: number) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
  };

  const resetScores = () => {
    setPlayers((prev) => prev.map((player) => ({ ...player, score: 0 })));
    setHistory([]);
  };

  const clearAllData = () => {
    localStorage.removeItem(STORAGE_KEY_PLAYERS);
    localStorage.removeItem(STORAGE_KEY_HISTORY);
    setPlayers(INITIAL_PLAYERS);
    setHistory([]);
  };

  const celebrateWinner = () => {
    if (!winner) return;
    setPrizeOpen(true);
    setCelebrationRun((prev) => prev + 1);
    setIsCelebrating(true);
  };

  return (
    <Box sx={appShellSx}>
      <Box sx={appContainerSx}>
        <AppHeader
          hasWinner={Boolean(winner)}
          onCelebrateWinner={celebrateWinner}
          onResetScores={resetScores}
          onClearAllData={clearAllData}
        />

        <Box sx={leaderboardGridSx}>
          <PlayersCard
            players={players}
            newPlayerName={newPlayerName}
            onNewPlayerNameChange={setNewPlayerName}
            onAddPlayer={addPlayer}
            onUpdatePlayerName={updatePlayerName}
            onAddPoints={addPoints}
            onRemovePlayer={removePlayer}
          />

          <Stack spacing={3}>
            <LeaderboardCard sortedPlayers={sortedPlayers} />
            <RecentPointsCard history={history} />
          </Stack>
        </Box>

        <WinnerDialog
          open={prizeOpen}
          onClose={() => setPrizeOpen(false)}
          isCelebrating={isCelebrating}
          celebrationRun={celebrationRun}
          winner={winner}
        />
      </Box>
    </Box>
  );
}

export default App;
