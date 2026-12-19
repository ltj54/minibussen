import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minibussen | Nettsideforslag",
  description: "Nettsideforslag for minibuss og selskapskjøring fra Modum.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nb">
      <body>{children}</body>
    </html>
  );
}
