import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "mymind",
  description: "A Next.js sandbox for Symphony-driven harness engineering workflows.",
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

