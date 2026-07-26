import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { storeInfo } from "@/data/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://hanwoo-restaurant.example.com";
const title = `${storeInfo.name} | ${storeInfo.region} 한우 전문점`;
const description = `${storeInfo.region}에 위치한 한우 전문점 ${storeInfo.name}. 엄선된 한우와 정성스러운 상차림, 가족 외식·회식·모임에 어울리는 룸과 단체석을 갖추고 있습니다. 전화 예약: ${storeInfo.phoneDisplay}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${storeInfo.name}`,
  },
  description,
  keywords: [
    storeInfo.name,
    "한우",
    "한우 전문점",
    `${storeInfo.region} 한우`,
    "한우 맛집",
    "회식 장소",
    "가족 외식",
    "단체석 예약",
    "룸 예약",
  ],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: storeInfo.name,
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${storeInfo.name} 대표 이미지`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${notoSansKr.variable} ${notoSerifKr.variable} antialiased bg-hanwoo-cream text-hanwoo-brown-dark`}
      >
        <Header />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileBottomNav />
      </body>
    </html>
  );
}
