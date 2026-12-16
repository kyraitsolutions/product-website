"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

const subscribe = () => () => {};

/**
 * One button that flips between light and dark. It shows the sun in light mode and the moon
 * in dark mode. A first-time visitor gets their device's setting; a click saves their choice.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is only known in the browser; render the light icon on the server.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex size-10 items-center justify-center overflow-hidden rounded-xl border border-ky-border bg-ky-bg-surface text-ky-text-secondary transition-colors hover:bg-ky-bg-surface-sunken hover:text-ky-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ky-ring",
        className,
      )}
    >
      <Sun
        aria-hidden
        className={cn("absolute size-[18px] transition-all duration-300", dark ? "-rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100")}
      />
      <Moon
        aria-hidden
        className={cn("absolute size-[18px] transition-all duration-300", dark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0")}
      />
    </button>
  );
}
