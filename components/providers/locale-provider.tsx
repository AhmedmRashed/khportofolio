"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";
import { copy, type Copy, type Locale } from "@/lib/copy";

type LocaleContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  isArabic: boolean;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
  t: Copy;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("locale");
    const nextLocale = stored === "ar" ? "ar" : "en";
    setLocaleState(nextLocale);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const isArabic = locale === "ar";

    root.lang = locale;
    root.dir = isArabic ? "rtl" : "ltr";
    root.classList.toggle("lang-ar", isArabic);
    root.classList.toggle("lang-en", !isArabic);
    window.localStorage.setItem("locale", locale);
  }, [locale]);

  function setLocale(localeValue: Locale) {
    setLocaleState(localeValue);
  }

  function toggleLocale() {
    setLocaleState((current) => (current === "en" ? "ar" : "en"));
  }

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dir: locale === "ar" ? "rtl" : "ltr",
        isArabic: locale === "ar",
        toggleLocale,
        setLocale,
        t: copy[locale]
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }

  return context;
}
