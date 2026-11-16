import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ThemeId } from "@/lib/fretforge/types";
import { loadTheme, saveTheme } from "@/lib/fretforge/storage";

const ThemeCtx = createContext<{
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
}>({ theme: "stage", setTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("stage");

  useEffect(() => {
    const t = loadTheme();
    setThemeState(t);
    document.documentElement.dataset.theme = t;
  }, []);

  const setTheme = (t: ThemeId) => {
    setThemeState(t);
    saveTheme(t);
    document.documentElement.dataset.theme = t;
  };

  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  return useContext(ThemeCtx);
}
