"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse" />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 dark:from-purple-700 dark:via-pink-700 dark:to-blue-700 flex items-center justify-center hover:scale-110 transition-transform duration-200 shadow-lg hover:shadow-xl"
      aria-label="Cambiar tema"
    >
      <div className="absolute inset-0.5 rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
        {theme === "dark" ? (
          <Moon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        ) : (
          <Sun className="w-5 h-5 text-yellow-600" />
        )}
      </div>
    </button>
  );
}
