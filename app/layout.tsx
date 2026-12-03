import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/instrument-sans/standard.css";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { EnquiryTray } from "@/components/commercial/enquiry-tray";

export const metadata: Metadata = {
  metadataBase: new URL("https://inmotionenergy.example"),
  title: {
    default: "Inmotion Energy Limited | Oil and gas, Nigeria",
    template: "%s | Inmotion Energy Limited",
  },
  description:
    "Inmotion Energy Limited is a Nigerian oil and gas company focused on asset development, exploration, operation and maintenance, and oil & gas services.",
  keywords: [
    "Inmotion Energy",
    "Nigerian oil and gas",
    "asset development",
    "exploration",
    "oilfield services",
    "equipment catalogue",
    "Lagos energy company",
  ],
  authors: [{ name: "Inmotion Energy Limited" }],
  creator: "Inmotion Energy Limited",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Inmotion Energy Limited",
    title: "Inmotion Energy Limited | Oil and gas, Nigeria",
    description:
      "Asset development, exploration, operation and maintenance, and oil & gas services.",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Inmotion Energy Limited | Oil and gas, Nigeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inmotion Energy Limited",
    description:
      "Asset development, exploration, operation and maintenance, and oil & gas services.",
    images: ["/images/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "energy",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06141A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-orange focus:px-4 focus:py-3 focus:text-sm focus:text-ink"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <EnquiryTray />
        </AppProviders>
      </body>
    </html>
  );
}
