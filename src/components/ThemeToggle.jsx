import { FiMoon, FiSun } from "react-icons/fi";
import useTheme from "../hooks/useTheme";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl transition hover:scale-110"
    >
      {theme === "dark" ? (
        <FiSun className="text-xl text-yellow-300" />
      ) : (
        <FiMoon className="text-xl text-slate-800" />
      )}
    </button>
  );
}

export default ThemeToggle;