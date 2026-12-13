import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_EVENT = "reisdevx:theme";

function applyTheme(light: boolean) {
  const root = document.documentElement;
  root.classList.toggle("light", light);
  root.classList.toggle("dark", !light);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f6f8fa" : "#070e17");
}

function getSnapshot() {
  return document.documentElement.classList.contains("light");
}

function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === "theme" || event.key === null) {
      applyTheme(event.newValue === "light");
      notify();
    }
  };
  window.addEventListener(THEME_EVENT, notify);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const label = light ? "Ativar tema escuro" : "Ativar tema claro";

  const toggle = () => {
    const next = !getSnapshot();
    applyTheme(next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      // Switching remains available when storage is blocked.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={light}
      className="theme-toggle w-11 h-11 flex items-center justify-center border border-border hover:border-foreground transition-colors rounded-sm"
    >
      {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );
}
