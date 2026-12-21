import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minibussen | Minibuss med sjåfør fra Modum",
  description: "Minibuss med sjåfør fra Modum for selskap, utflukter og lengre turer. Bestill på telefon.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nb">
      <body>{children}</body>
    </html>
  );
}
