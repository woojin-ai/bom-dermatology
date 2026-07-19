import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { buildSiteJsonLd } from "@/lib/site-jsonld";

const dmSerif = DM_Serif_Display({
  variable: "--font-dmserif",
  subsets: ["latin"],
  weight: ["400"],
});

const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const title = "BOM DERMATOLOGY | 신사 봄피부과의원 · 여드름 · 색소 · 일반피부과";
const description =
  "신사 봄피부과의원. 원장 직접 진료, 순한 성분 우선, 충분한 상담 시간 — 여드름부터 일반 피부질환까지 정직하게 진료합니다.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ko_KR",
    images: ["/images/hero-poster.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${dmSerif.variable} ${dmSans.variable} antialiased`}>
      <body className="bg-brand-bg text-brand-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildSiteJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
