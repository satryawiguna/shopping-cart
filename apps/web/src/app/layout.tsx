import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "精品商店",
  description: "精品購物商城 — 發現精選好物",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="bg-[var(--color-surface)] min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
