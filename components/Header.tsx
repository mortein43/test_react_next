"use client";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="flex justify-center items-center p-4">
      <ThemeToggle />
    </header>
  );
}
