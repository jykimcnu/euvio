/**
 * 미리보기(/preview) 화면의 다섯 구역.
 * id는 화면 안의 이동 주소, key는 translations.ts의 preview.rail에서 메뉴 이름을 찾는 열쇠입니다.
 */
export const PREVIEW_STATIONS = [
  { id: "technology", key: "vision" },
  { id: "core-technology", key: "tech" },
  { id: "research", key: "proof" },
  { id: "pipeline", key: "path" },
  { id: "leadership", key: "team" },
] as const;

export type PreviewStationKey = (typeof PREVIEW_STATIONS)[number]["key"];
