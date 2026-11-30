"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "../lib/content";

const NAV: Record<Locale, { href: string; label: string }[]> = {
  "zh-hk": [
    { href: "", label: "首頁" },
    { href: "/satellite-data", label: "衛星數據" },
    { href: "/solutions", label: "解決方案" },
    { href: "/resources", label: "資源中心" },
    { href: "/about", label: "關於我們" },
    { href: "/contact", label: "聯絡我們" },
  ],
  en: [
    { href: "", label: "Home" },
    { href: "/satellite-data", label: "Satellite Data" },
    { href: "/solutions", label: "Solutions" },
    { href: "/resources", label: "Resources" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
};

/**
 * Site header. The live site also linked to the in-preparation Satellite AI
 * subscription page; that link is deliberately omitted from this rebuild.
 */
export default function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;
  const otherLocale: Locale = locale === "zh-hk" ? "en" : "zh-hk";
  const rest = pathname.replace(/^\/(zh-hk|en)/, "");
  const otherPath = `/${otherLocale}${rest}`;
  const t = NAV[locale];
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const toggleLabel =
    locale === "zh-hk"
      ? open
        ? "關閉選單"
        : "開啟選單"
      : open
        ? "Close menu"
        : "Open menu";

  return (
    <header className="site-header">
      <div className="container">
        <Link href={`/${locale}`} className="brand" aria-label="KANTAO">
          <Image
            src="/logo-dark-bg.svg"
            alt="KANTAO"
            width={110}
            height={40}
            priority
          />
        </Link>
        <button
          type="button"
          className={`menu-toggle${open ? " open" : ""}`}
          aria-expanded={open}
          aria-label={toggleLabel}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {t.map((item) => (
            <Link key={item.href} href={`/${locale}${item.href}`}>
              {item.label}
            </Link>
          ))}
          <span className="lang-switcher">
            <Link
              href={`/${locale}${rest}`}
              className={locale === "zh-hk" ? "active" : ""}
              hrefLang="zh-HK"
            >
              繁中
            </Link>
            <Link
              href={otherPath}
              className={locale === "en" ? "active" : ""}
              hrefLang="en"
            >
              EN
            </Link>
          </span>
        </nav>
      </div>
    </header>
  );
}
