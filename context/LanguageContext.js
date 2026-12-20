import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { readStorage, writeStorage } from "@/lib/storage";
import { dictionaries } from "@/data/i18n";

const LANG_KEY = "rr_locale_v1";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = readStorage(LANG_KEY, "en");
    if (saved === "fa" || saved === "en") {
      setLocaleState(saved);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const isRTL = locale === "fa";
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    if (mounted) {
      writeStorage(LANG_KEY, locale);
    }
  }, [locale, mounted]);

  const setLocale = useCallback((next) => {
    if (next === "fa" || next === "en") {
      setLocaleState(next);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "fa" : "en"));
  }, []);

  const dict = useMemo(() => dictionaries[locale] || dictionaries.en, [locale]);
  const isRTL = locale === "fa";

  const value = useMemo(
    () => ({
      locale,
      isRTL,
      dir: isRTL ? "rtl" : "ltr",
      dict,
      setLocale,
      toggleLanguage,
    }),
    [locale, isRTL, dict, setLocale, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
