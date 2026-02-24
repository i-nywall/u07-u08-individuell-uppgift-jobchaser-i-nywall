import { createContext, useContext } from "react";

export type Themes = "auto" | "light" | "dark";

interface ThemeContextType {
  theme: Themes;
  setTheme: (theme: Themes) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
);

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);

  // Throw an error if used outside of provider
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
