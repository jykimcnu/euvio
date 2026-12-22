"use client";

import { CSSProperties, ReactNode, useState } from "react";
import Footer from "./Footer";
import { useLanguage } from "@/app/LanguageContext";
import { patents } from "@/lib/patents";
import { PREVIEW_STATIONS, PreviewStationKey } from "@/lib/preview";
import { publications } from "@/lib/publications";

/*
 * 디자인 기준
 * - 제목은 명조체, 본문과 라벨은 고딕체. 작은 영문 라벨은 대문자와 넓은 자간으로 구분합니다.
 * - 상자 대신 가는 선으로 구획하고, 배경은 흰색과 따뜻한 종이색을 번갈아 씁니다.
 * - 초록과 파랑은 두 사업(EuVio HealthCare, EuVio Biotech)을 가리킬 때만 씁니다.
 */
const SERIF: CSSProperties = { fontFamily: 'var(--font-serif-kr), "Noto Serif KR", "Nanum Myeongjo", serif' };
// 작은 영문 라벨용 글꼴. 타자기 느낌의 고정폭 글꼴 대신 본문과 같은 고딕체를 씁니다.
const MONO: CSSProperties = { fontFamily: 'var(--font-inter), "Pretendard", sans-serif' };
const PAPER = "#f6f4ef";
const BLUE = "#185cd6";
const GREEN = "#3d9420"; // 노란 기가 도는 초록: 파랑과 뚜렷이 구분되도록

const LANE: Record<string, { line: string; fill: string; tint: string }> = {
  hc: { line: "#3d9420", fill: "#2f8a16", tint: "#d6ecc9" }, // EuVio HealthCare (식품): 초록
  bt: { line: BLUE, fill: BLUE, tint: "#d3e0f8" }, // EuVio Biotech (의약품): 파랑
};
const NEUTRAL = { line: "#000000", fill: "#000000", tint: "#dddddd" };
const lane = (key: string) => LANE[key] ?? NEUTRAL;


// 고정폭 글꼴과 넓은 자간은 영문·숫자 라벨에만 씁니다. 한글 라벨은 고딕체로 둡니다.
const isLatin = (node: ReactNode) => typeof node === "string" && /^[\u0000-\u024F\u2000-\u21FF]*$/.test(node);

function Tag({ children, solid = false }: { children: ReactNode; solid?: boolean }) {
  const latin = isLatin(children);
  return (
    <span
      style={latin ? MONO : undefined}
      className={`inline-flex w-fit flex-shrink-0 items-center whitespace-nowrap rounded-[4px] px-2 py-0.5 text-xs ${
        latin ? "font-medium uppercase tracking-[0.06em]" : "font-semibold"
      } ${solid ? "bg-black text-white" : "border border-black/45 text-black"}`}
    >
      {children}
    </span>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  const latin = isLatin(children);
  return (
    <span
      style={latin ? MONO : undefined}
      className={`text-xs text-black sm:text-sm ${latin ? "font-medium uppercase tracking-[0.14em]" : "font-bold"}`}
    >
      {children}
    </span>
  );
}

/** "m3-2", "CRISPR-Cas9"처럼 하이픈이 든 짧은 이름은 줄 끝에서 둘로 나뉘지 않게 묶습니다. */
function keepCodesTogether(text: string): ReactNode {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      {word.includes("-") && word.length <= 12 ? <span className="whitespace-nowrap">{word}</span> : word}
    </span>
  ));
}

/** 메일 프로그램이 없는 방문자도 쓸 수 있도록 이메일 주소를 클립보드에 복사합니다. */
function CopyButton({ text, label, copiedLabel }: { text: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // 클립보드 API를 쓸 수 없는 환경(구형 브라우저 등)을 위한 대체 방법
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="rounded-md border border-white bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-white/85 sm:text-base"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}

function More({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group mt-8">
      <summary
        style={{ color: BLUE, borderColor: BLUE }}
        className="flex w-fit cursor-pointer list-none items-center gap-2 border-b pb-0.5 text-sm font-bold [&::-webkit-details-marker]:hidden"
      >
        <span className="inline-block text-base leading-none transition-transform group-open:rotate-45" aria-hidden="true">
          +
        </span>
        {label}
      </summary>
      <div className="mt-5 text-base leading-7 text-[#143f96] [&_*]:text-[#143f96]!">{children}</div>
    </details>
  );
}

function Station({
  station,
  number,
  claim,
  lead,
  paper = false,
  children,
}: {
  station: PreviewStationKey;
  number: number;
  claim: string;
  lead?: string;
  paper?: boolean;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const id = PREVIEW_STATIONS.find((s) => s.key === station)?.id ?? station;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-black/15 px-4 py-14 sm:px-6 lg:py-20"
      style={{ backgroundColor: paper ? PAPER : "#ffffff" }}
    >
      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
        <div className="mb-6 flex items-baseline gap-3 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:mb-0 lg:block lg:self-start">
          <Kicker>{String(number).padStart(2, "0")}</Kicker>
          <p className="text-base font-bold text-black lg:mt-2 lg:text-lg">{t.preview.rail[station]}</p>
        </div>
        <div>
          <h2
            id={`${id}-title`}
            style={SERIF}
            className="max-w-4xl text-2xl font-bold leading-[1.3] tracking-tight text-black sm:text-3xl lg:text-4xl lg:leading-[1.3]"
          >
            {claim}
          </h2>
          {lead && <p className="mt-5 max-w-3xl text-lg leading-8 text-black sm:text-xl sm:leading-9">{lead}</p>}
          <div className="mt-8 sm:mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

/**
 * 장에서 뇌까지 이어지는 축을 그린 그림.
 * 왼쪽 아래(GUT)는 막대 모양의 균, 오른쪽 위(BRAIN)는 가지를 뻗은 신경세포이고, 둘 사이를 점과 곡선이 잇습니다.
 * 난수 씨앗이 고정되어 있어 항상 같은 모양으로 그려집니다.
 */
function buildAxis() {
  let seed = 20260318;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const gauss = () => (rand() + rand() + rand() + rand() - 2) / 1.2;
  const f = (n: number) => n.toFixed(1);
  const point = (u: number) => ({
    x: 50 + 460 * u,
    y: 350 - 280 * u + 34 * Math.sin(u * Math.PI * 2.4),
  });
  const around = (u: number, spread: number) => {
    const p0 = point(u);
    const p1 = point(Math.min(1, u + 0.01));
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    const off = gauss() * spread;
    return { x: p0.x - (dy / len) * off, y: p0.y + (dx / len) * off };
  };
  // 양 끝은 초록과 파랑이 또렷하게 남고, 색은 가운데 구간에서만 바뀝니다.
  const base = (u: number) => {
    const a = [72, 160, 36]; // 초록 (GUT)
    const b = [24, 92, 214]; // 파랑 (BRAIN)
    const k = Math.min(1, Math.max(0, (u - 0.38) / 0.3));
    const e = k * k * (3 - 2 * k);
    return a.map((v, i) => v + (b[i] - v) * e);
  };
  // 같은 색 안에서 점마다 옅고 짙은 정도를 다르게 합니다.
  const tone = (u: number, shift = 0) => {
    const k = Math.min(0.75, Math.max(-0.5, rand() * 0.8 - 0.3 + shift)); // 음수는 짙게, 양수는 옅게
    const target = k < 0 ? 0 : 255;
    return `rgb(${base(u)
      .map((v) => Math.round(v + (target - v) * Math.abs(k)))
      .join(",")})`;
  };
  const size = (r: number) => r * (0.55 + rand() * 1.0);

  // GUT: 구불구불 접힌 장의 모양과 그 안팎의 균.
  type Dot = { cx: string; cy: string; r: string; fill: string; opacity: string };
  const rods: Dot[] = [];
  // 장: 좌우로 느슨하게 굽이치며 올라가는 흐름. 굽이의 폭과 높이가 고르지 않고, 점을 군데군데 비워 윤곽만 암시합니다.
  const gut = (k: number) => ({
    x: 124 + (62 + 12 * Math.sin(7 * k)) * Math.cos(Math.PI * 3 * k + Math.PI + 0.45 * Math.sin(9 * k)),
    y: 388 - 122 * k + 8 * Math.sin(11 * k),
  });
  for (let i = 0; i <= 190; i++) {
    if (rand() < 0.42) continue;
    const g = gut(i / 190);
    rods.push({
      cx: f(g.x + gauss() * 4.8),
      cy: f(g.y + gauss() * 4.8),
      r: f(size(2.7)),
      fill: tone(0, 0.22),
      opacity: (0.55 + rand() * 0.45).toFixed(2),
    });
  }
  // 주변에 흩어진 점들이 윤곽을 흐려 줍니다.
  for (let i = 0; i < 130; i++) {
    const angle = rand() * Math.PI * 2;
    const distance = 10 + Math.pow(rand(), 0.75) * 92;
    rods.push({
      cx: f(124 + Math.cos(angle) * distance),
      cy: f(326 + Math.sin(angle) * distance * 0.9),
      r: f(0.6 + rand() * 2),
      fill: tone(0, 0.1),
      opacity: (0.4 + rand() * 0.45).toFixed(2),
    });
  }
  // 균: 작은 점 두세 개를 한 줄로 놓은 짙은 초록. 장을 따라 흩어져 있습니다.
  for (let n = 0; n < 52; n++) {
    const g = gut(rand());
    const cx = g.x + gauss() * 9;
    const cy = g.y + gauss() * 9;
    const angle = rand() * Math.PI;
    const count = 2 + Math.floor(rand() * 2);
    const r = 1.3 + rand() * 0.8;
    for (let i = 0; i < count; i++) {
      const d = (i - (count - 1) / 2) * r * 1.8;
      rods.push({
        cx: f(cx + Math.cos(angle) * d),
        cy: f(cy + Math.sin(angle) * d),
        r: f(r * (0.85 + rand() * 0.3)),
        fill: tone(0, -0.3),
        opacity: (0.8 + rand() * 0.2).toFixed(2),
      });
    }
  }

  // 가운데: 장에서 뇌로 이어지는 점
  const dots: Dot[] = Array.from({ length: 170 }, () => {
    const u = 0.32 + rand() * 0.48;
    const c = around(u, 9 + 10 * Math.abs(u - 0.52));
    return {
      cx: f(c.x),
      cy: f(c.y),
      r: f(0.9 + rand() * 2.3),
      fill: tone(u),
      opacity: (0.6 + rand() * 0.4).toFixed(2),
    };
  });

  // 장과 뇌를 잇는 선도 크기와 농도가 다른 점을 이어서 그립니다.
  const SOMA_U = 0.86;
  for (let i = 0; i < 80; i++) {
    const u = 0.29 + (i / 79) * (SOMA_U - 0.3);
    const c = around(u, 1.6);
    dots.push({
      cx: f(c.x),
      cy: f(c.y),
      r: f(0.8 + rand() * 2.1),
      fill: tone(u),
      opacity: (0.7 + rand() * 0.3).toFixed(2),
    });
  }

  // BRAIN: 가지를 뻗은 신경세포
  const soma = point(SOMA_U);
  const neuron: Dot[] = [];
  const grow = (x: number, y: number, angle: number, length: number, depth: number, width: number) => {
    const ex = x + Math.cos(angle) * length;
    const ey = y + Math.sin(angle) * length;
    const bend = (rand() - 0.5) * length * 0.5;
    const cx = (x + ex) / 2 - Math.sin(angle) * bend;
    const cy = (y + ey) / 2 + Math.cos(angle) * bend;
    // 가지를 선으로 긋지 않고, 가지를 따라 점을 찍습니다.
    const steps = Math.max(3, Math.round(length / (width * 1.9 + 1.4)));
    // 점을 군데군데 비우고 가지에서 조금씩 흩어 놓아, 신경세포 모양이 암시만 되게 합니다.
    const scatter = 1.2 + (3 - depth) * 1.5;
    for (let i = 1; i <= steps; i++) {
      if (rand() < 0.36) continue;
      const k = i / steps;
      neuron.push({
        cx: f((1 - k) * (1 - k) * x + 2 * (1 - k) * k * cx + k * k * ex + gauss() * scatter),
        cy: f((1 - k) * (1 - k) * y + 2 * (1 - k) * k * cy + k * k * ey + gauss() * scatter),
        r: f(size(depth === 0 && i === steps ? width * 0.95 + 0.5 : width * 0.62 + 0.3)),
        fill: tone(1),
        opacity: (0.7 + rand() * 0.3).toFixed(2),
      });
    }
    if (depth === 0) return;
    const children = rand() < 0.3 ? 3 : rand() < 0.2 ? 1 : 2;
    for (let i = 0; i < children; i++) {
      const turn = (i - (children - 1) / 2) * (0.5 + rand() * 0.6) + (rand() - 0.5) * 0.6;
      grow(ex, ey, angle + turn, length * (0.55 + rand() * 0.35), depth - 1, width * 0.72);
    }
  };
  // 곡선이 들어오는 왼쪽 아래 방향은 비워 두고, 나머지 방향으로 길이와 각도가 제각각인 가지를 냅니다.
  [-2.75, -2.05, -1.35, -0.65, 0.05, 0.8, 1.5].forEach((angle) => {
    grow(soma.x, soma.y, angle + (rand() - 0.5) * 0.7, 16 + rand() * 24, rand() < 0.35 ? 2 : 3, 3.4);
  });
  // 세포체는 큰 점 하나 대신 작은 점 몇 개의 뭉치로 둡니다.
  for (let i = 0; i < 7; i++) {
    neuron.push({
      cx: f(soma.x + gauss() * 4.5),
      cy: f(soma.y + gauss() * 4.5),
      r: f(2 + rand() * 2.6),
      fill: tone(1),
      opacity: (0.75 + rand() * 0.25).toFixed(2),
    });
  }
  // 주변에 흩어진 점들이 윤곽을 흐려 줍니다.
  for (let i = 0; i < 90; i++) {
    const angle = -2.9 + rand() * 4.7;
    const distance = 14 + Math.pow(rand(), 0.75) * 92;
    neuron.push({
      cx: f(soma.x + Math.cos(angle) * distance),
      cy: f(soma.y + Math.sin(angle) * distance),
      r: f(0.6 + rand() * 2.1),
      fill: tone(1),
      opacity: (0.45 + rand() * 0.45).toFixed(2),
    });
  }

  return { rods, dots, neuron };
}
const AXIS = buildAxis();

function AxisArt() {
  return (
    <svg viewBox="18 14 532 432" role="img" aria-label="Gut to brain" style={{ width: "100%", height: "auto" }}>
      {[...AXIS.rods, ...AXIS.dots, ...AXIS.neuron].map((dot, i) => (
        <circle key={i} {...dot} />
      ))}
      <g style={MONO} fontSize="15" fontWeight="700" letterSpacing="2" fill="#000000">
        <text x="104" y="438">GUT</text>
        <text x="478" y="238">BRAIN</text>
      </g>
    </svg>
  );
}

export default function PreviewPage() {
  const { t, lang } = useLanguage();
  const p = t.preview;

  // 제목의 "프로바이오틱스"는 초록, "의약품"은 파랑으로 표시합니다.
  const toneColor: Record<string, string | undefined> = { hc: GREEN, bt: BLUE, none: undefined };
  const statusLabels: Record<string, string> = t.pipeline.statusLabels;
  const index2 = (n: number) => String(n + 1).padStart(2, "0");
  // 한글이 섞이는 작은 라벨은 영문 화면에서만 고정폭 글꼴을 씁니다.
  const mono = lang === "en" ? MONO : undefined;

  return (
    <>
      <main id="main" className="bg-white text-black">
        {/* 첫 화면 */}
        <section id="hero" className="px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:pb-14 lg:pt-20" style={{ backgroundColor: PAPER }}>
          <div className="mx-auto max-w-7xl">
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-6">
              <div>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span style={MONO} className="text-sm font-semibold italic text-black sm:text-base">
                    Akkermansia muciniphila
                  </span>
                  <span className="hidden h-px w-8 bg-black sm:inline-block" aria-hidden="true" />
                  <Kicker>Neurobiome</Kicker>
                </p>
                <h1
                  style={SERIF}
                  className="mt-6 text-4xl font-bold leading-[1.2] tracking-tight text-black sm:text-5xl sm:leading-[1.2] lg:text-6xl lg:leading-[1.2]"
                >
                  {p.headline.map((line, i) => (
                    <span key={i} className="block">
                      {line.map((part, j) => (
                        <span key={j} style={{ color: toneColor[part.tone] }}>
                          {part.text}
                        </span>
                      ))}
                    </span>
                  ))}
                </h1>
                <p className="mt-7 max-w-xl text-lg leading-8 text-black sm:text-xl sm:leading-9">{t.hero.description}</p>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:gap-4">
                  <a
                    href="#core-technology"
                    className="inline-flex items-center justify-center rounded-md bg-black px-4 py-3 text-sm font-bold text-white transition hover:opacity-80 sm:px-7 sm:text-base"
                  >
                    {t.hero.ctaPrimary}
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-md border border-black px-4 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white sm:px-7 sm:text-base"
                  >
                    {t.hero.ctaSecondary}
                  </a>
                </div>
              </div>
              <div className="mx-auto mt-10 w-full max-w-md lg:mt-0 lg:max-w-none" aria-hidden="true">
                <AxisArt />
              </div>
            </div>

            <ul className="mt-12 grid border-t border-black md:grid-cols-2 lg:mt-16">
              {t.vision.units.map((unit, index) => (
                <li
                  key={unit.key}
                  className={`flex flex-col items-start gap-3 py-6 ${
                    index > 0 ? "border-t border-black/15 md:border-l md:border-t-0 md:pl-8" : "md:pr-8"
                  }`}
                >
                  <img
                    src={unit.logo}
                    alt={unit.brand}
                    width={unit.logoWidth}
                    height={unit.logoHeight}
                    style={{ height: "4.01rem", width: "auto" }}
                  />
                  <p className="text-base leading-7 text-black sm:text-lg sm:leading-8">{unit.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 01 비전 */}
        <Station station="vision" number={1} claim={p.vision.claim} lead={p.vision.statement}>
          <ol className="grid gap-8 md:grid-cols-3">
            {p.vision.pillars.map((pillar, index) => (
              <li key={index} className="border-t-2 border-black pt-4">
                <Kicker>{index2(index)}</Kicker>
                <h3 className="mt-2 text-2xl font-bold text-black">{pillar.title}</h3>
                <p className="mt-3 text-lg leading-8 text-black">{pillar.body}</p>
              </li>
            ))}
          </ol>
          <More label={p.vision.backgroundLabel}>
            <p className="font-bold">{t.opportunity.noteTitle}</p>
            <p className="mt-1 max-w-3xl">{t.opportunity.noteBody}</p>
            <p className="mt-10 font-bold">{t.opportunity.stressTitle}</p>
            <p className="mt-1 max-w-3xl">{t.opportunity.description}</p>
            <ul className="mt-6 grid gap-6 border-t border-black/15 pt-6 md:grid-cols-3">
              {t.opportunity.metrics.map((metric, index) => (
                <li key={index}>
                  <div style={SERIF} className="text-4xl font-bold tracking-tight text-black">
                    {metric.prefix}
                    {metric.decimals > 0 ? metric.value.toFixed(metric.decimals) : metric.value}
                    {metric.suffix}
                  </div>
                  <p className="mt-2 text-base leading-7 text-black">{metric.label}</p>
                  <p style={mono} className="mt-1 text-xs font-medium text-black">
                    {metric.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-10 font-bold">{t.opportunity.cognition.title}</p>
            <p className="mt-1 max-w-3xl">{t.opportunity.cognition.description}</p>
            <ul className="mt-6 grid gap-6 border-t border-black/15 pt-6 md:grid-cols-3">
              {t.opportunity.cognition.metrics.map((metric, index) => (
                <li key={index}>
                  <div style={SERIF} className="text-4xl font-bold tracking-tight text-black">
                    {metric.display}
                  </div>
                  <p className="mt-2 text-base leading-7 text-black">{metric.label}</p>
                  <p style={mono} className="mt-1 text-xs font-medium text-black">
                    {metric.detail}
                  </p>
                </li>
              ))}
            </ul>
            {t.opportunity.statNote && <p className="mt-4 max-w-3xl text-sm leading-6">{t.opportunity.statNote}</p>}
          </More>
        </Station>

        {/* 02 경쟁력 */}
        <Station station="tech" number={2} claim={p.tech.claim} paper>
          <ol className="border-t border-black">
            {t.coreTechnology.items.map((item, index) => (
              <li
                key={item.key}
                className="grid gap-x-8 gap-y-3 border-b border-black/15 py-6 md:grid-cols-[11rem_minmax(0,1fr)] xl:grid-cols-[11rem_minmax(0,1fr)_17rem]"
              >
                <div className="flex items-baseline gap-3 md:block">
                  <Kicker>{index2(index)}</Kicker>
                  <p style={MONO} className="text-xs font-medium uppercase tracking-[0.1em] text-black md:mt-2">
                    {item.name}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold leading-snug text-black">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-base leading-7 text-black">{item.description}</p>
                </div>
                <div className="md:col-start-2 xl:col-start-3">
                  <p className="text-base font-semibold leading-6 text-black">{item.meaning}</p>
                  {item.status && (
                    <div className="mt-3">
                      <Tag>{item.status}</Tag>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <More label={t.akkermansia.title}>
            <ul className="grid gap-8 md:grid-cols-3">
              {t.akkermansia.facts.map((fact, index) => (
                <li key={index}>
                  <p className="font-bold">{fact.title}</p>
                  <p className="mt-1">{fact.body}</p>
                  {fact.href && (
                    <a
                      href={fact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={MONO}
                      className="mt-2 inline-block text-xs font-medium underline"
                    >
                      {fact.source} ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl font-medium">{t.akkermansia.closing}</p>
          </More>
        </Station>

        {/* 03 R&D */}
        <Station station="proof" number={3} claim={p.proof.claim} lead={p.proof.lead}>
          <Kicker>{p.proof.themesTitle}</Kicker>
          <ul className="mt-3 grid gap-8 md:grid-cols-3">
            {p.proof.themes.map((theme, index) => (
              <li key={index} className="flex flex-col border-t-2 border-black pt-4">
                <p className="text-2xl font-bold text-black">{theme.title}</p>
                <p className="mb-4 mt-3 flex-1 text-lg leading-8 text-black">{theme.body}</p>
                <Tag>{theme.status}</Tag>
              </li>
            ))}
          </ul>

          <More label={p.proof.background.label}>
            <p className="max-w-3xl">{p.proof.background.intro}</p>
            <ul className="mt-6 grid gap-6 border-t border-black/15 pt-6 md:grid-cols-3">
              {p.proof.background.items.map((item, index) => (
                <li key={index}>
                  <p className="font-bold text-black">{item.title}</p>
                  <p className="mt-2 text-base leading-7 text-black">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-3xl">{p.proof.background.note}</p>
          </More>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <figure className="rounded-lg border border-black/20 p-5 sm:p-6" style={{ backgroundColor: PAPER }}>
              <figcaption className="text-base font-bold text-black sm:text-lg">{p.proof.figureTitle}</figcaption>
              <div className="mx-auto mt-5 max-w-md rounded-md bg-white p-4">
                <ol
                  style={mono}
                  className="grid grid-cols-3 gap-2 border-b border-black/20 pb-2 text-center text-xs font-medium leading-5 text-black"
                >
                  {p.proof.groups.map((group, index) => (
                    <li key={index}>{group}</li>
                  ))}
                </ol>
                {p.proof.figures.map((fig) => (
                  <div key={fig.src} className="mt-4">
                    {fig.panels.length > 0 ? (
                      // 세 장을 위쪽 그룹 머리글, 수상돌기 그림과 같은 세 칸에 하나씩 놓아 세로선을 맞춥니다.
                      <div role="img" aria-label={fig.alt} className="grid grid-cols-3 gap-2">
                        {fig.panels.map((panel) => (
                          <img
                            key={panel.src}
                            src={panel.src}
                            alt=""
                            width={panel.width}
                            height={panel.height}
                            style={{ width: `${fig.widthPercent}%`, height: "auto", marginInline: "auto" }}
                          />
                        ))}
                      </div>
                    ) : (
                      <img
                        src={fig.src}
                        alt={fig.alt}
                        width={fig.width}
                        height={fig.height}
                        style={{ width: `${fig.widthPercent}%`, height: "auto", marginInline: "auto" }}
                      />
                    )}
                    <p className="mt-2 text-center text-sm font-medium text-black">{fig.caption}</p>
                  </div>
                ))}
              </div>
              {t.research.note && <p className="mt-5 text-sm font-medium leading-6 text-black">{t.research.note}</p>}
            </figure>

            <div>
              <ul className="border-t border-black">
                {publications.map((pub) => (
                  <li key={pub.id} className="border-b border-black/15 py-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span style={MONO} className="text-sm font-medium text-black">
                        {pub.year} · {pub.journal}
                      </span>
                      {pub.status[lang] && <Tag solid>{pub.status[lang]}</Tag>}
                      <Tag>{p.proof.mouse}</Tag>
                    </div>
                    <p className="mt-1.5 text-lg font-bold leading-6 text-black">{pub.summary[lang]}</p>
                    <p lang="en" className="mt-1 text-sm italic leading-5 text-black">
                      {pub.title}
                    </p>
                    {pub.doi && (
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-sm font-bold underline underline-offset-4"
                        style={{ color: BLUE }}
                      >
                        {t.research.doiLabel} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <ul className="border-t border-black">
                  {patents.map((patent) => (
                    <li key={patent.id} className="flex items-start justify-between gap-4 border-b border-black/15 py-3">
                      <div>
                        <div className="text-sm font-medium text-black">{patent.category[lang]}</div>
                        <div className="mt-0.5 text-lg font-bold leading-6 text-black">{keepCodesTogether(patent.technology[lang])}</div>
                        {patent.number && (
                          <div style={MONO} className="mt-0.5 text-sm font-medium text-black">
                            {patent.number}
                            {patent.year ? ` · ${patent.year}` : ""}
                          </div>
                        )}
                      </div>
                      <Tag solid={patent.status === "registered"}>
                        {t.intellectualProperty.statusLabels[patent.status]}
                      </Tag>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-medium leading-6 text-black">{p.path.ipNote}</p>
              </div>
            </div>
          </div>
          {/* 두 논문을 나란히 놓아 하나의 이야기로 보여 줍니다. */}
          <div className="mt-12">
            <p className="mb-5 text-xl font-bold text-black sm:text-2xl">{p.proof.compare.title}</p>
            {/* 넓은 화면: 표 */}
            <table className="hidden w-full border-t-2 border-black text-left md:table">
              <thead>
                <tr className="border-b border-black">
                  <th className="w-[16%] py-3" />
                  {p.proof.compare.heads.map((head) => (
                    <th key={head} scope="col" style={mono} className="w-[42%] py-3 pr-6 text-sm font-semibold text-black">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.proof.compare.rows.map((row) => (
                  <tr key={row.label} className="border-b border-black/15 align-top">
                    <th scope="row" className="py-3 pr-4 text-base font-bold text-black">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={index} className="py-3 pr-6 text-base font-medium leading-7 text-black">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {/* 좁은 화면: 연구별 카드 */}
            <div className="grid gap-6 md:hidden">
              {p.proof.compare.heads.map((head, index) => (
                <div key={head} className="border-t-2 border-black pt-3">
                  <p style={mono} className="text-sm font-semibold text-black">
                    {head}
                  </p>
                  <dl className="mt-2">
                    {p.proof.compare.rows.map((row) => (
                      <div key={row.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 border-b border-black/15 py-2">
                        <dt className="text-base font-bold text-black">{row.label}</dt>
                        <dd className="text-base font-medium leading-7 text-black">{row.values[index]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-4 text-base font-medium leading-7 text-black">{p.proof.compare.note}</p>
          </div>
        </Station>

        {/* 04 사업소개 */}
        <Station station="path" number={4} claim={p.path.claim} lead={t.pipeline.description} paper>
          <ul style={mono} className="mb-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-black">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-black" aria-hidden="true" />
              {statusLabels.done}
            </li>
            <li className="flex items-center gap-2">
              <span
                className="h-1.5 w-8 rounded-full"
                style={{ backgroundImage: "repeating-linear-gradient(135deg, #000 0 5px, rgba(0,0,0,0.2) 5px 10px)" }}
                aria-hidden="true"
              />
              {statusLabels.inProgress}
            </li>
            <li className="flex items-center gap-2">
              <span
                className="h-1.5 w-8 rounded-full bg-black/20"
                style={{ boxShadow: "inset 0 0 0 1.5px #000" }}
                aria-hidden="true"
              />
              {statusLabels.preparing}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-black/20" aria-hidden="true" />
              {statusLabels.planned}
            </li>
          </ul>

          {t.pipeline.tracks.map((track) => {
            const road = t.pipeline.roadmap.find((r) => r.key === track.key);
            if (!road) return null;
            const color = lane(track.key);
            return (
              <article key={track.key} className="mt-6 border-t border-black pt-6">
                <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-end lg:gap-8">
                  <img
                    src={track.logo}
                    alt={track.brand}
                    width={track.logoWidth}
                    height={track.logoHeight}
                    style={{ height: "2.6rem", width: "auto" }}
                    className="flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-bold leading-snug text-black">{track.name}</h3>
                    {track.target && (
                      <p className="mt-1 text-sm font-medium leading-6 text-black">
                        {t.pipeline.labels.target}: {track.target}
                      </p>
                    )}
                  </div>
                </div>

                {/* 넓은 화면: 단계 막대 */}
                <ol
                  className="mt-6 hidden grid-cols-[repeat(var(--steps),minmax(0,1fr))] gap-3 md:grid"
                  style={{ "--steps": road.steps.length } as CSSProperties}
                >
                  {road.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>
                      <span
                        className="block h-2 overflow-hidden rounded-full"
                        style={{
                          // 진행률 수치는 쓰지 않고 네 단계만 구분합니다: 완료(채움), 진행 중(빗금), 준비 중(테두리), 계획(옅은 바탕).
                          backgroundColor: step.status === "done" ? color.fill : color.tint,
                          backgroundImage:
                            step.status === "inProgress"
                              ? `repeating-linear-gradient(135deg, ${color.fill} 0 5px, ${color.tint} 5px 10px)`
                              : undefined,
                          boxShadow: step.status === "preparing" ? `inset 0 0 0 1.5px ${color.fill}` : undefined,
                        }}
                        aria-hidden="true"
                      />
                      <span style={mono} className="mt-3 block text-xs font-semibold text-black">
                        {index2(stepIndex)} · {statusLabels[step.status]}
                      </span>
                      <span className="mt-1 block text-base font-bold leading-6 text-black">{step.name}</span>
                    </li>
                  ))}
                </ol>

                {/* 좁은 화면: 세로 타임라인 */}
                <ol className="mt-5 md:hidden">
                  {road.steps.map((step, stepIndex) => (
                    <li
                      key={stepIndex}
                      className="relative border-l-2 py-2 pl-6"
                      style={{ borderColor: step.status === "planned" ? color.tint : color.fill }}
                    >
                      <span
                        className="absolute -left-[7px] top-3.5 h-3 w-3 rounded-full border-2"
                        style={{
                          borderColor: step.status === "planned" ? color.tint : color.fill,
                          backgroundColor: step.status === "done" ? color.fill : "#ffffff",
                        }}
                        aria-hidden="true"
                      />
                      <span className="text-base font-bold text-black">{step.name}</span>
                      <span style={mono} className="text-xs font-semibold text-black">
                        {" "}
                        · {statusLabels[step.status]}
                      </span>
                    </li>
                  ))}
                </ol>

                {track.focus && (
                  <p className="mt-6 text-base leading-7 text-black">
                    <span className="font-bold" style={{ color: color.fill }}>
                      {track.focusLabel}
                    </span>
                    <span className="font-medium">: {track.focus}</span>
                  </p>
                )}
                {track.key === "hc" && (
                  <p className="mt-2 text-base leading-8 text-black">
                    <span className="font-bold">{p.path.brandLabel}</span>
                    <span className="font-medium">: </span>
                    <span className="text-2xl font-bold" style={{ color: color.fill }}>
                      {t.brand.subtitle}
                    </span>
                    <span className="block font-medium sm:inline">
                      <span className="hidden sm:inline"> — </span>
                      {t.brand.tagline}
                    </span>
                  </p>
                )}
              </article>
            );
          })}

          {t.pipeline.note && <p className="mt-6 max-w-3xl text-sm font-medium leading-6 text-black">{t.pipeline.note}</p>}

          <More label={p.path.moreLabel}>
            <div className="grid gap-10 md:grid-cols-2">
              {t.pipeline.tracks.map((track) => {
                const unit = t.business.units.find((u) => u.key === track.key);
                if (!unit) return null;
                return (
                  <div key={track.key}>
                    <p className="text-lg font-bold" style={{ color: lane(track.key).fill }}>
                      {track.brand}
                    </p>
                    <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-[7rem_minmax(0,1fr)]">
                      <dt className="font-bold">{t.pipeline.labels.path}</dt>
                      <dd>{track.path}</dd>
                      <dt className="font-bold">{t.pipeline.labels.stage}</dt>
                      <dd>{track.stage}</dd>
                      <dt className="font-bold">{t.business.rowLabels.direction}</dt>
                      <dd>{unit.direction}</dd>
                      <dt className="font-bold">{t.business.rowLabels.partnership}</dt>
                      <dd>{unit.partnership}</dd>
                      <dt className="font-bold">{t.business.rowLabels.goal}</dt>
                      <dd>{unit.goal}</dd>
                      {track.key === "hc" && (
                        <>
                          <dt className="font-bold">{p.path.brandLabel}</dt>
                          <dd>{t.brand.description}</dd>
                        </>
                      )}
                    </dl>
                  </div>
                );
              })}
            </div>
          </More>
        </Station>

        {/* 05 회사소개 */}
        <Station station="team" number={5} claim={p.team.claim} lead={t.leadership.intro}>
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="border-t-2 border-black pt-4">
              <Kicker>{p.team.ceo.label}</Kicker>
              {p.team.ceo.name && <p className="mt-2 text-2xl font-bold text-black">{p.team.ceo.name}</p>}
              {/* 경력은 한 줄에 하나씩. 긴 줄이 접혀도 항목이 구분되도록 줄마다 간격을 둡니다. */}
              <ul className="mt-2 space-y-1.5">
                {[p.team.ceo.affiliation, ...p.team.ceo.field.split("\n")].filter(Boolean).map((line, index) => (
                  <li key={index} className="text-lg leading-7 text-black">
                    {line}
                  </li>
                ))}
              </ul>
              {p.team.ceo.role && <p className="mt-2 text-lg leading-8 text-black">{p.team.ceo.role}</p>}
            </div>
            <div className="border-t-2 border-black pt-4">
              <Kicker>{p.team.foundersLabel}</Kicker>
              <p className="mt-2 text-lg leading-8 text-black">{p.team.foundersNote}</p>
              <ul className="mt-3 border-t border-black/15">
                {p.team.founders.map((founder, index) => (
                  <li
                    key={index}
                    className="grid gap-x-6 border-b border-black/15 py-3 sm:grid-cols-[10rem_minmax(0,1fr)]"
                  >
                    <span className="text-lg font-bold text-black">{founder.field}</span>
                    <span className="text-lg leading-8 text-black">{founder.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t-2 border-black pt-6">
            {/* 첫 줄은 강조 문구, 나머지는 설명입니다. translations.ts에서 \n으로 나눕니다. */}
            <p
              style={{ ...SERIF, textWrap: "balance" }}
              className="text-2xl font-bold leading-snug tracking-tight text-black sm:text-3xl"
            >
              {t.leadership.description.split("\n")[0]}
            </p>
            <p className="mt-3 text-xl font-medium leading-8 text-black sm:text-2xl sm:leading-9">
              {t.leadership.description.split("\n").slice(1).join("\n")}
            </p>
          </div>
        </Station>
      </main>

      {/* 연락처 */}
      <section id="contact" aria-labelledby="contact-title" className="bg-[#0b1627] px-4 py-14 text-white sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col">
            <span style={mono} className="text-xs font-bold uppercase text-white sm:text-sm">
              {p.contactLabel}
            </span>
            <h2
              id="contact-title"
              style={SERIF}
              className="mt-4 text-2xl font-bold leading-[1.3] tracking-tight sm:text-3xl lg:text-4xl lg:leading-[1.3]"
            >
              {t.partnership.title}
            </h2>
          </div>
          {/* 문의 양식 대신 이메일 주소를 직접 보여 줍니다. 문의 유형 버튼은 제목이 채워진 메일 작성 창을 엽니다. */}
          <div className="flex flex-col justify-center border-t border-white/30 pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <span style={mono} className="text-xs font-bold uppercase tracking-[0.14em]">
              {t.contact.emailLabel}
            </span>
            <a
              href={`mailto:${t.contact.email}`}
              style={SERIF}
              className="mt-3 w-fit break-all text-2xl font-bold underline underline-offset-8 sm:text-3xl lg:text-4xl"
            >
              {t.contact.email}
            </a>
            <div className="mt-5">
              <CopyButton text={t.contact.email} label={t.contact.copyLabel} copiedLabel={t.contact.copiedLabel} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.partnership.tracks.map((track) => (
                <a
                  key={track.key}
                  href={`mailto:${t.contact.email}?subject=${encodeURIComponent(`[${track.cta}]`)}`}
                  className="rounded-md border border-white px-4 py-2 text-sm font-bold text-white transition hover:bg-white hover:text-black sm:text-base"
                >
                  {track.cta}
                </a>
              ))}
            </div>
            <span style={mono} className="mt-10 text-xs font-bold uppercase tracking-[0.14em]">
              {t.contact.addressLabel}
            </span>
            <p className="mt-2 text-base leading-7">{t.contact.headquarters}</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
