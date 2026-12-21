import type { Metadata, Viewport } from "next";
import { Inter, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./LanguageContext";
import Navbar from "@/components/Navbar";
import {
  SITE_URL,
  CONTACT_EMAIL,
  NAVER_SITE_VERIFICATION,
  GOOGLE_SITE_VERIFICATION,
  BING_SITE_VERIFICATION,
} from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// 제목용 명조체 (미리보기 화면에서 사용)
const serifKr = Noto_Serif_KR({
  variable: "--font-serif-kr",
  weight: ["600", "700"],
  subsets: ["latin"],
  preload: false,
});


const description =
  "유비오(EuVio)는 아커만시아 뮤시니필라(Akkermansia muciniphila)가 장-뇌 축을 통해 신경세포에 작용하는 기전을 연구합니다. 차세대 프로바이오틱스부터 치료제까지, 과학으로 발견해서 기술로 구현합니다. Akkermansia, from Probiotics to Pharmaceuticals.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "유비오(EuVio Inc.) | 아커만시아, 프로바이오틱스부터 의약품까지",
  description,
  keywords: [
    "유비오", "EuVio", "아커만시아", "아커만시아 뮤시니필라", "Akkermansia muciniphila", "Akkermansia",
    "장-뇌 축", "gut-brain axis", "Neurobiome", "마이크로바이옴", "MindBiotics",
  ],
  alternates: {
    canonical: "/",
    languages: { ko: "/", en: "/en", "x-default": "/" },
  },
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    // 네이버와 Bing은 같은 other 칸에 들어갑니다. 값이 빈 것은 태그가 나오지 않습니다.
    ...(NAVER_SITE_VERIFICATION || BING_SITE_VERIFICATION
      ? {
          other: {
            ...(NAVER_SITE_VERIFICATION ? { "naver-site-verification": NAVER_SITE_VERIFICATION } : {}),
            ...(BING_SITE_VERIFICATION ? { "msvalidate.01": BING_SITE_VERIFICATION } : {}),
          },
        }
      : {}),
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "EuVio Inc.",
    title: "유비오(EuVio) | 아커만시아, 프로바이오틱스부터 의약품까지",
    description,
    locale: "ko_KR",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "EuVio | Akkermansia, from Probiotics to Pharmaceuticals",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EuVio Inc.",
  legalName: "유비오 주식회사",
  alternateName: ["유비오(주)", "유비오", "EuVio", "EuVio Biotech", "EuVio HealthCare"],
  url: SITE_URL,
  email: CONTACT_EMAIL,
  description,
  knowsAbout: ["Akkermansia muciniphila", "아커만시아", "gut-brain axis", "microbiome"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Room 609, Biological Sciences Bldg. (N11), Chungnam National University, 99 Daehak-ro",
    addressLocality: "Yuseong-gu, Daejeon",
    postalCode: "34134",
    addressCountry: "KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${inter.variable} ${serifKr.variable} antialiased bg-slate-50 text-black overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <div className="pt-[var(--nav-h)]">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}