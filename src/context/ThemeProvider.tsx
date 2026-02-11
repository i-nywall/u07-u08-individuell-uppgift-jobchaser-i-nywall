import { useEffect, useState } from "react";
import { ThemeContext, type Themes } from "./ThemeContext";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Themes>(() => {
    // Get theme from local storage before defaulting to light
    const saved = localStorage.getItem("theme");
    return saved ? (saved as Themes) : "light";
  });

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const value = {
    theme,
    toggleTheme,
  };

  useEffect(() => {
    // Update theme by setting class on body
    document.body.classList.add(theme);
    // Save theme to persistent between refreshes.
    localStorage.setItem("theme", theme);
    return () => {
      document.body.classList.remove(theme);
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
