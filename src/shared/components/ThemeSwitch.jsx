import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const ThemeSwitch = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative cursor-pointer inline-flex h-6 w-11 items-center rounded-full transition-colors bg-secondary"
      aria-label="Toggle theme"
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform duration-200 ease-in-out ${
          isDark ? "translate-x-6" : "translate-x-1"
        }`}
      >
        {isDark ? (
          <Moon className="h-3 w-3 text-primary-foreground ml-0.5 mt-0.5" />
        ) : (
          <Sun className="h-3 w-3 text-primary-foreground ml-0.5 mt-0.5" />
        )}
      </span>
    </button>
  );
};

export default ThemeSwitch;
