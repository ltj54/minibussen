import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sourceSerif = localFont({ src: "./fonts/source-serif-4.woff2", variable: "--font-heading", display: "swap" });

export const metadata: Metadata = {
  title: "Minibussen | Minibuss med sjåfør fra Modum",
  description: "Minibuss med sjåfør fra Modum for selskap, utflukter og lengre turer. Bestill på telefon.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nb" className={sourceSerif.variable}>
      <body>{children}</body>
    </html>
  );
}
