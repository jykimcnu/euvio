import type { Metadata } from "next";
import PreviewPage from "@/components/PreviewPage";

const description =
  "EuVio studies how Akkermansia muciniphila acts on neurons through the gut-brain axis. From next-generation probiotics to therapeutics, discovered through science and realized through technology.";

// 영문 페이지. 화면 내용은 국문과 같은 구성이며, 언어는 주소(/en)로 정해집니다.
export const metadata: Metadata = {
  title: "EuVio Inc. | Akkermansia, from Probiotics to Pharmaceuticals",
  description,
  alternates: {
    canonical: "/en",
    languages: { ko: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: "/en",
    siteName: "EuVio Inc.",
    title: "EuVio | Akkermansia, from Probiotics to Pharmaceuticals",
    description,
    locale: "en_US",
    alternateLocale: ["ko_KR"],
  },
  twitter: {
    card: "summary_large_image",
    title: "EuVio | Akkermansia, from Probiotics to Pharmaceuticals",
    description,
  },
};

export default function EnglishHome() {
  return <PreviewPage />;
}
