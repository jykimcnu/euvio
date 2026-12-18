import type { Localized } from "./translations";

/**
 * 유비오의 지식재산권 목록.
 * status 표시 문구는 translations.ts의 intellectualProperty.statusLabels에 있습니다.
 */
export type PatentStatus = "registered" | "filed" | "provisional";

export type Patent = {
  id: string;
  category: Localized;
  technology: Localized;
  status: PatentStatus;
  /** 등록번호 또는 출원번호. 공개하지 않으려면 빈 문자열. */
  number: string;
  /** 등록 또는 출원 연도. 공개하지 않으려면 null. */
  year: number | null;
};

export const patents: Patent[] = [
  {
    id: "kr-10-2835266",
    category: { ko: "균주 특허", en: "Strain patent" },
    technology: {
      ko: "아커만시아 뮤시니필라 m3-2 균주 및 이의 용도",
      en: "Akkermansia muciniphila m3-2 strain and its use"
    },
    status: "registered",
    number: "10-2835266",
    year: 2025
  },
  {
    id: "kr-10-2025-0046617",
    category: { ko: "균주 특허", en: "Strain patent" },
    technology: {
      ko: "아커만시아 뮤시니필라 H29 균주 및 이의 용도",
      en: "Akkermansia muciniphila H29 strain and its use"
    },
    status: "filed",
    number: "10-2025-0046617",
    year: 2025
  },
  {
    id: "kr-10-2026-0083193",
    category: { ko: "플랫폼 기술", en: "Platform technology" },
    technology: {
      ko: "Akkermansia 유래 CRISPR-Cas9 시스템 및 이를 이용한 유전자 편집 방법",
      en: "Akkermansia-derived CRISPR-Cas9 system and genome-editing method using the same"
    },
    status: "filed",
    number: "10-2026-0083193",
    year: 2026
  }
];
