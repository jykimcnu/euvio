import type { Localized } from "./translations";

/**
 * 유비오 연구진의 논문 목록.
 * 새 논문은 배열 맨 위에 추가합니다 (최신순).
 */
export type Publication = {
  id: string;
  year: number;
  journal: string;
  /** 논문 원제목 (영문 그대로) */
  title: string;
  /** 일반 방문자를 위한 한 줄 설명 */
  summary: Localized;
  /** DOI. 없으면 빈 문자열로 두면 링크가 표시되지 않습니다. */
  doi: string;
  /** 게재 상태 표시 문구 (예: "게재 예정"). 표시하지 않으려면 빈 문자열. */
  status: Localized;
};

export const publications: Publication[] = [
  {
    id: "jmicrobiol-2026-h29",
    year: 2026,
    journal: "Journal of Microbiology",
    title:
      "Live and Pasteurized Akkermansia muciniphila H29 Attenuate Chronic Stress–Induced Behavioral and Neuronal Alterations with ER Proteostasis–Related Transcriptional Changes",
    summary: {
      ko: "생균과 저온 살균 균주 모두 만성 스트레스에 따른 행동·신경세포 변화를 완화",
      en: "Both the live and pasteurized strain attenuated chronic stress–induced behavioral and neuronal changes"
    },
    // TODO: 게재되면 DOI를 입력하고 status를 비우세요.
    doi: "",
    status: { ko: "In press", en: "In press" }
  },
  {
    id: "gutmicrobes-2025-negr1",
    year: 2025,
    journal: "Gut Microbes",
    title:
      "Akkermansia muciniphila reverses neuronal atrophy in Negr1 knockout mice with depression-like phenotypes",
    summary: {
      ko: "아커만시아 투여 후 신경세포 위축이 완화됨 (우울 유사 표현형을 보이는 돌연변이 마우스)",
      en: "Akkermansia alleviated neuronal atrophy in mutant mice with depression-like phenotypes"
    },
    // 링크를 표시하지 않기 위해 비워 둡니다. DOI: 10.1080/19490976.2025.2508424
    doi: "",
    status: { ko: "", en: "" }
  }
];
