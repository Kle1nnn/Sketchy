"use client";

import { Cog, Play } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { ThemeSwitch } from "./theme-switch";
import { ConfigDrawer } from "./config-drawer";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-auto mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <img className="h-20 w-auto" src="/logo.png" alt="Sketchy Logo" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/playground" className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 hidden sm:flex"
              >
                <Play className="h-4 w-4" />
                Playground
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="sm:hidden" asChild>
              <Link href="/playground">
                <Play className="h-5 w-5" />
              </Link>
            </Button>

            <ThemeSwitch />

            <ConfigDrawer />
          </div>
        </div>
      </div>
    </header>
  );
}
