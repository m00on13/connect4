import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Connect 4",
  description: "Two-player Connect 4 game",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
