import { useTheme, type Themes } from "@context/ThemeContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const themes: { id: Themes; icon: string; ariaLabel: string }[] = [
    { id: "light", icon: "i-heroicons:sun", ariaLabel: "Light Mode" },
    { id: "dark", icon: "i-heroicons:moon", ariaLabel: "Dark Mode" },
    {
      id: "auto",
      icon: "i-heroicons:computer-desktop",
      ariaLabel: "Follow System theme",
    },
  ];

  return (
    <div className="rounded-full bg-dark dark:bg-light text-light dark:text-dark">
      <form className="grid grid-cols-3 gap-2 p-0.25">
        {themes.map((themeButton) => (
          <label
            key={themeButton.id}
            className={`has-checked:b-2 b-light dark:b-dark rounded-full size-8 grid place-content-center text-4`}
            htmlFor={themeButton.id}
            aria-label={themeButton.ariaLabel}
          >
            <input
              type="radio"
              name="theme"
              id={themeButton.id}
              value={themeButton.id}
              checked={themeButton.id === theme}
              className="appearance-none"
              onChange={() => setTheme(themeButton.id)}
            />
            <div className={themeButton.icon} />
          </label>
        ))}
      </form>
    </div>
  );
}
