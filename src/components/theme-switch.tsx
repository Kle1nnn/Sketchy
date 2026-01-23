"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react"; // ← add this
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Wait until mounted on client to avoid hydration mismatch / undefined theme
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Optional: render a placeholder (invisible or skeleton) during SSR/initial mount
    return (
      <Button className="rounded-full" variant="ghost" size="icon" disabled>
        <Sun className="h-[1.2rem] w-[1.2rem] " /> {/* or empty */}
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded-full"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 " />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
