"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "buildstack_theme";
const THEME_CHANGE_EVENT = "buildstack-theme-change";
const VALID_THEMES = new Set(["light", "dark", "system"]);

const ThemeContext = createContext({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
  mounted: false,
});

function getSystemTheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredTheme() {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && VALID_THEMES.has(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

function applyThemeToDocument(resolved) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const isDark = resolved === "dark";
  root.classList.toggle("dark", isDark);
  root.dataset.theme = isDark ? "dark" : "light";
  root.style.colorScheme = isDark ? "dark" : "light";
}

function subscribeThemeStore(callback) {
  const handleStorage = (e) => {
    if (!e || e.key === null || e.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function subscribeSystemStore(callback) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const subscribeMounted = () => () => {};

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(
    subscribeThemeStore,
    readStoredTheme,
    () => "system"
  );
  const systemTheme = useSyncExternalStore(
    subscribeSystemStore,
    getSystemTheme,
    () => "light"
  );
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false
  );

  const resolvedTheme = theme === "system" ? systemTheme : theme;

  // Pure DOM synchronization — no setState inside effect
  useEffect(() => {
    applyThemeToDocument(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = useCallback((nextTheme) => {
    const normalized = String(nextTheme || "system").toLowerCase();
    const safeTheme = VALID_THEMES.has(normalized) ? normalized : "system";
    try {
      window.localStorage.setItem(STORAGE_KEY, safeTheme);
    } catch {
      // ignore storage errors in restricted environments
    }
    const nextResolved = safeTheme === "system" ? getSystemTheme() : safeTheme;
    applyThemeToDocument(nextResolved);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const currentResolved = theme === "system" ? getSystemTheme() : theme;
    const nextTheme = currentResolved === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [theme, setTheme]);

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      toggleTheme,
      mounted,
    }),
    [theme, resolvedTheme, setTheme, toggleTheme, mounted]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
