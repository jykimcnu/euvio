import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./LanguageContext";
import Navbar from "@/components/Navbar";
import { SITE_URL, CONTACT_EMAIL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const description =
  "유비오(EuVio)는 아커만시아 뮤시니필라(Akkermansia muciniphila)가 장-뇌 축을 통해 신경세포에 작용하는 기전을 연구합니다. 프로바이오틱스를 넘어 의약품 개발까지. EuVio studies Akkermansia muciniphila and the gut-brain axis, beyond probiotics toward therapeutics.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "유비오(EuVio Inc.) | 아커만시아 뮤시니필라: 프로바이오틱스를 넘어 의약품으로",
  description,
  keywords: [
    "유비오", "EuVio", "아커만시아", "아커만시아 뮤시니필라", "Akkermansia muciniphila", "Akkermansia",
    "장-뇌 축", "gut-brain axis", "Neurobiome", "마이크로바이옴", "MindBiotics",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "EuVio Inc.",
    title: "유비오(EuVio) | 아커만시아, 프로바이오틱스를 넘어 의약품 개발까지",
    description,
    locale: "ko_KR",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "EuVio | Akkermansia muciniphila: Beyond Probiotics, Toward Therapeutics",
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
        className={`${inter.variable} antialiased bg-slate-50 text-slate-900 overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <div className="pt-24 md:pt-28">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}