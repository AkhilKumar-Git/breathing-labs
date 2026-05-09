import { useEffect } from "react";
import { useSettings } from "@/context/SettingsContext";

export function ThemeSync() {
  const { settings } = useSettings();

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.classList.toggle("dark", settings.theme === "dark");
  }, [settings.theme]);

  return null;
}
