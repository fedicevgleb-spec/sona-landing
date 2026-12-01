import type { Metadata } from "next";
import {
  getSiteUrl,
  siteDescription,
  siteTitle,
} from "@/src/shared/config/site";
import { Header } from "@/src/widgets";
import "normalize.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    title: "Sona",
    capable: false,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Sona",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 696,
        height: 392,
        alt: siteDescription,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
