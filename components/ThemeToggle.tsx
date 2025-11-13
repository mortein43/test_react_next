"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="p-3 w-14 h-14 cursor-pointer"
    >
      {isDark ? (
        <Sun className="w-12! h-12!" />
      ) : (
        <Moon className="w-12! h-12!" />
      )}
    </Button>
  );
}
