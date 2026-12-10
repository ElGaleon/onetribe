"use client";

import { createContext, useContext } from "react";
import { theme, type Theme } from "@/lib/theme";

const ThemeContext = createContext<Theme>(theme);

export const useTheme = () => useContext(ThemeContext);

// Inietta i token come CSS variables su :root via <style>: valido in SSR, niente flash.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const vars = [
    ...Object.entries(theme.colors).map(([k, v]) => `--${k}:${v}`),
    `--radius:${theme.radius}`,
  ].join(";");

  return (
    <ThemeContext.Provider value={theme}>
      <style>{`:root{${vars}}`}</style>
      {children}
    </ThemeContext.Provider>
  );
}
