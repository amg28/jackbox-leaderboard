import { StrictMode, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider } from "@mui/material";
import App from './App.tsx'
import { createAppTheme, type ThemeMode } from "./theme/appTheme";

const STORAGE_KEY_THEME_MODE = "jackbox_theme_mode";

function readStoredThemeMode(): ThemeMode {
  try {
    const savedMode = localStorage.getItem(STORAGE_KEY_THEME_MODE);
    return savedMode === "light" || savedMode === "dark" ? savedMode : "dark";
  } catch {
    return "dark";
  }
}

function RootApp() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(readStoredThemeMode);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_THEME_MODE, themeMode);
  }, [themeMode]);

  const appTheme = useMemo(() => createAppTheme(themeMode), [themeMode]);

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <App
        themeMode={themeMode}
        onToggleTheme={() => setThemeMode((prev) => (prev === "dark" ? "light" : "dark"))}
      />
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootApp />
  </StrictMode>,
)
