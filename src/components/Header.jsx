import { useTheme } from "../context/ThemeContext";

function Header({ name, onNameChange }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-2xl font-bold text-white dark:text-white flex items-center gap-2">
        Hello,
        <input
          type="text"
          value={name}
          placeholder="your name"
          onChange={(e) => onNameChange(e.target.value)}
          className="bg-transparent border-b-2 border-zinc-500 focus:border-violet-400 outline-none text-violet-300 placeholder-zinc-500 w-36 transition-colors"
        />
      </h2>
      <button onClick={toggleTheme} className="text-xl">
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </div>
  );
}

export default Header;
