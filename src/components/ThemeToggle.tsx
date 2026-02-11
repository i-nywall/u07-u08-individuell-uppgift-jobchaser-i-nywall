import { useTheme } from "@context/ThemeContext";
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const icons = {
    light: "i-heroicons:sun",
    dark: "i-heroicons:moon",
  };

  return (
    <button
      className="light:bg-dark dark:bg-light rounded-full aspect-ratio-square p-2"
      onClick={toggleTheme}
    >
      <div
        className={`size-8 light:text-light dark:text-dark ${icons[theme]}`}
      />
    </button>
  );
}
