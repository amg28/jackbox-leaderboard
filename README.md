# Jackbox Leaderboard

Free and easy score tracking for Jackbox sessions, so you can quickly keep leaderboard standings and give points to friends during game night.

## Features

- Add, rename, and remove players
- Award and remove points with compact score controls (`+5`, `+3`, `+1`, `-1`, `-3`, `-5`)
- Live leaderboard with top-rank highlighting
- Recent points history panel (scrollable with a compact 3-row viewport)
- Winner celebration popup
- Auto-save to `localStorage`
- Dark/light theme switch with a floating button in the bottom-left corner

## Stack

- React 19 + TypeScript
- Vite 8
- MUI 7

## Run Locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

```bash
npm run dev      # start local dev server
npm run build    # type-check + production build
npm run preview  # preview production build locally
npm run lint     # run ESLint
```

## React Compiler

React Compiler is enabled in this project through Vite using:

- `@vitejs/plugin-react` `reactCompilerPreset`
- `@rolldown/plugin-babel`

Configured in `vite.config.ts`.
