import { useEffect, useState } from "react";
import { ThemeContext, type Themes } from "./ThemeContext";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Themes>(() => {
    // Get theme from local storage before defaulting to auto
    const saved = localStorage.getItem("theme");
    return saved ? (saved as Themes) : "auto";
  });

  /**
   * Update theme and save it in local storage
   */
  const set = (theme: Themes) => {
    setTheme(theme);
    localStorage.setItem("theme", theme);
  };

  const value = {
    theme,
    setTheme: set,
  };

  useEffect(() => {
    const prefersDarkMedia = window.matchMedia("(prefers-color-scheme: dark)");
    function updateTheme() {
      // get preferred theme
      const mediaTheme = prefersDarkMedia.matches ? "dark" : "light";
      const pageTheme = theme === "auto" ? mediaTheme : theme;
      // Update theme by setting attribute on body
      document.body.setAttribute("data-theme", pageTheme);
    }
    // Call updateTheme to set initial theme
    updateTheme();
    // But also whenever preferred theme changes
    prefersDarkMedia.addEventListener("change", updateTheme);
    return () => {
      document.body.removeAttribute("data-theme");
      prefersDarkMedia.removeEventListener("change", updateTheme);
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
