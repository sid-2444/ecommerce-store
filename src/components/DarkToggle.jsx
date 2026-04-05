import { useEffect, useState } from "react";

function DarkToggle() {
  const [dark, setDark] = useState(() => {
    // Load from localStorage OR system preference
    if (localStorage.theme) {
      return localStorage.theme === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 transition"
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}

export default DarkToggle;