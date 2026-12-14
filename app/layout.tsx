import type { Metadata } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

// Self-hosted via next/font: Inter for Latin, Noto Sans TC for CJK.
// The CSS variables are consumed by the body font stack in globals.css.
// (Defined here, in the root layout, because this is where <body> lives.)
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  // NOTE: the real Google Fonts subset for this family is "chinese-hongkong",
  // but the next/font metadata bundled with Next 16.4.6 omits it — both the
  // .d.ts and font-data.json list only cyrillic/latin/latin-ext/vietnamese,
  // so naming it fails type-check AND the runtime subset validation.
  // Workaround: preload:false. The Google Fonts CSS response is not filtered
  // by subset, and the loader downloads every @font-face file it contains —
  // so with preloading off, next/font still downloads and self-hosts all
  // unicode-range slices, including chinese-hongkong. CJK glyphs are covered;
  // only the <link rel="preload"> tags are skipped.
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-tc",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kantao.space"),
  title: "KANTAO TECHNOLOGY (HK) LIMITED",
  description:
    "Satellite data and earth observation applications — KANTAO TECHNOLOGY (HK) LIMITED.",
  verification: {
    other: {
      "baidu-site-verification": "codeva-zLlDboFErm",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className={`${inter.variable} ${notoSansTC.variable}`}>
        {children}
      </body>
    </html>
  );
}
