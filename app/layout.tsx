import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Andry Januar / A26 - Design Portfolio",
    template: "%s / Andry Januar",
  },
  description:
    "Multidisciplinary design portfolio by Andry Januar, covering brand identity, websites, illustration, UI/UX, and experimental visual systems.",
  applicationName: "Andry Januar Portfolio",
  authors: [{ name: "Andry Januar" }],
  creator: "Andry Januar",
  publisher: "Andry Januar",
  keywords: [
    "Andry Januar",
    "A26",
    "portfolio design",
    "graphic designer Indonesia",
    "brand identity",
    "UI designer",
    "illustration",
    "visual design",
  ],
  icons: {
    icon: "/logo-a26.png",
    apple: "/logo-a26.png",
  },
  openGraph: {
    title: "Andry Januar / A26 - Design Portfolio",
    description:
      "Brand identity, websites, illustration, UI/UX, and experimental visual systems by Andry Januar.",
    type: "website",
    locale: "en_US",
    siteName: "Andry Januar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andry Januar / A26 - Design Portfolio",
    description:
      "Multidisciplinary design portfolio covering identity, interfaces, illustration, and experiments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html id="top" lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
