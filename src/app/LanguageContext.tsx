"use client";

import React, { createContext, useContext, useEffect, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Language, translations, Translation } from "@/lib/translations";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

/** 언어별 주소. 국문은 "/", 영문은 "/en" 입니다. */
export const LANGUAGE_PATHS: Record<Language, string> = { ko: "/", en: "/en" };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // 언어는 주소로 정해집니다. 검색엔진이 국문과 영문을 각각 읽을 수 있도록
  // 브라우저 언어나 저장된 값으로 바꾸지 않습니다.
  const lang: Language = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ko";

  // 언어를 바꾸면 해당 언어의 주소로 이동합니다. 보고 있던 구역(#...)은 유지합니다.
  const setLang = (newLang: Language) => {
    if (newLang === lang) return;
    router.push(LANGUAGE_PATHS[newLang] + window.location.hash);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: translations[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
