"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { Locale, TRANSLATIONS, TranslationKey } from "./translations";

const STORAGE_KEY = "meridian-lang";

interface LanguageContextValue {
  lang: Locale;
  setLang: (next: Locale) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
}

let currentLang: Locale = "en";
let initializedFromStorage = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredLang(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "zh-CN" ? "zh-CN" : "en";
  } catch {
    return "en";
  }
}

function setGlobalLang(next: Locale) {
  currentLang = next;
  initializedFromStorage = true;
  if (typeof document !== "undefined") {
    document.documentElement.lang = next;
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }
  notifyListeners();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): Locale {
  if (!initializedFromStorage && typeof window !== "undefined") {
    initializedFromStorage = true;
    const saved = readStoredLang();
    if (saved !== currentLang) {
      currentLang = saved;
    }
  }
  return currentLang;
}

function getServerSnapshot(): Locale {
  return "en";
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Locale) => {
    setGlobalLang(next);
  }, []);

  const toggleLang = useCallback(() => {
    setGlobalLang(currentLang === "en" ? "zh-CN" : "en");
  }, []);

  const t = useCallback(
    (key: TranslationKey) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key],
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      setLang: () => {},
      toggleLang: () => {},
      t: (key) => TRANSLATIONS.en[key],
    };
  }
  return ctx;
}
