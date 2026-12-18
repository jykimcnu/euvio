"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/LanguageContext";
import { PREVIEW_STATIONS } from "@/lib/preview";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  const toggleLang = () => {
    setLang(lang === "en" ? "ko" : "en");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // 상단 메뉴가 곧 진행 레일입니다: 지금 보고 있는 구역을 표시하고, 아래 가장자리의 선이 스크롤을 따라 채워집니다.
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = -1;
      PREVIEW_STATIONS.forEach((station, index) => {
        const el = document.getElementById(station.id);
        if (el && el.getBoundingClientRect().top <= line) current = index;
      });
      setActive(current);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Esc로 모바일 메뉴를 닫고 초점을 버튼으로 돌려줍니다.
  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const links = PREVIEW_STATIONS.map((station) => ({
    href: `#${station.id}`,
    label: t.preview.rail[station.key],
  }));
  const cta = { href: "#contact", label: t.preview.contactLabel };
  const isActive = (index: number) => index === active;

  const ctaClass = "bg-black text-white hover:opacity-80";
  const langClass = "border border-black/40 text-black hover:border-black";
  const langLabel = lang === "en" ? "한글 (KR)" : "English (EN)";
  const langAttr = lang === "en" ? "ko" : "en";

  return (
    <header className="fixed top-0 z-50 w-full border-b border-black/10 bg-white/90 text-black backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[var(--nav-h)] items-center justify-between">
          <a href="#hero" aria-label="EuVio Inc." className="block min-w-0 pr-4">
            {/* 로고: 그림 + EuVio Inc. + 슬로건. 슬로건은 로고의 양 끝에 맞춰 그림 파일 안에 들어 있습니다.
                크기는 폭으로 정합니다 (높이는 비율에 따라 자동). */}
            <img
              src="/images/logo/euvio-logo-horizontal-inc-tagline.svg"
              alt={`EuVio Inc. ${t.nav.tagline}`}
              width={365}
              height={137}
              className="w-[11.5rem] sm:w-[12.75rem] md:w-[14.25rem] lg:w-[15.75rem]"
            />
          </a>

          <div className="flex items-center gap-3 md:gap-4">
            <nav
              aria-label={t.nav.primary}
              className="hidden lg:flex items-center whitespace-nowrap gap-5 xl:gap-7 text-base xl:text-lg font-semibold text-black"
            >
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(index) ? "location" : undefined}
                  className={`border-b-2 py-1 transition-colors ${
                    isActive(index) ? "border-black font-extrabold" : "border-transparent hover:border-black/40"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a href={cta.href} className={`rounded-md px-5 py-2 transition ${ctaClass}`}>
                {cta.label}
              </a>
            </nav>

            <button
              type="button"
              lang={langAttr}
              onClick={toggleLang}
              className={`hidden lg:flex items-center whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold transition-all ${langClass}`}
            >
              {langLabel}
            </button>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-black bg-white text-base font-semibold text-black"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
            >
              <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label={t.nav.primary}
            className="lg:hidden mb-3 max-h-[calc(100dvh-var(--nav-h)-1rem)] overflow-y-auto rounded-2xl border border-black/15 bg-white p-4 shadow-lg"
          >
            <div className="flex flex-col gap-4 font-semibold text-base text-black">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive(index) ? "location" : undefined}
                  className={isActive(index) ? "font-extrabold underline underline-offset-4" : ""}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={cta.href}
                onClick={closeMenu}
                className={`rounded-full px-4 py-2 text-center ${ctaClass}`}
              >
                {cta.label}
              </a>

              <button
                type="button"
                lang={langAttr}
                onClick={() => {
                  toggleLang();
                  closeMenu();
                }}
                className={`flex w-full items-center justify-center rounded-full px-3.5 py-2 font-bold transition-all ${langClass}`}
              >
                {langLabel}
              </button>
            </div>
          </nav>
        )}
      </div>
      <div
        ref={barRef}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left"
        style={{ transform: "scaleX(0)", background: "linear-gradient(90deg, #3d9420, #185cd6)" }}
        aria-hidden="true"
      />
    </header>
  );
}
