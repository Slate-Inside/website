import type { ReactNode } from "react";
import type { Viewport } from "next";
import Script from "next/script";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { ThemeProvider } from "./theme-provider";
import type { Locale } from "@/lib/locales";
import "@/app/globals.css";

export const siteViewport: Viewport = { themeColor: "#000000", colorScheme: "dark light" };

// A static export (GitHub Pages): no per-request nonce, so no nonce attributes.
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const nonce = undefined;
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <ThemeProvider nonce={nonce}>
          {locale === "fr" && <Script src="/assets/lang.js" strategy="beforeInteractive" nonce={nonce} />}
          <SiteHeader locale={locale} />
          {children}
          <SiteFooter locale={locale} />
          <Script src="/assets/support.js" strategy="afterInteractive" nonce={nonce} />
        </ThemeProvider>
      </body>
    </html>
  );
}
