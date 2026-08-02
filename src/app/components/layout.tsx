import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORVIXQ | Financial Technology Platform",
  description:
    "ORVIXQ is a financial technology platform providing financial research tools, portfolio organization, market information, and intelligent digital experiences.",

  keywords: [
    "ORVIXQ",
    "Financial Technology",
    "FinTech",
    "Portfolio",
    "Market Research",
    "Financial Research",
    "Stock Screener",
    "AI Research",
  ],

  authors: [{ name: "ORVIXQ" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}