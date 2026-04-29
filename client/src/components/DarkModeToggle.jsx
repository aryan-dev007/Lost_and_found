import React from 'react';
import { useEffect } from 'react';

const DarkModeToggle = () => {
  useEffect(() => {
    const dark = localStorage.getItem('theme') === 'dark';
    document.documentElement.classList.toggle('dark', dark);
  }, []);

  const toggleDark = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleDark}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition font-semibold"
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      <span className="inline dark:hidden">🌙</span>
      <span className="hidden dark:inline">☀️</span>
    </button>
  );
};

export default DarkModeToggle;
