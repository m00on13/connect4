import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://connect4-premium.vercel.app"),
  title: "Connect 4 | Premium Strategy Game",
  description: "A sleek, modern, and minimalist Connect 4 experience built with Next.js and CSS modules. Challenge your friends in this high-fidelity board game.",
  keywords: ["Connect 4", "Board Game", "Next.js", "Strategy Game", "Multiplayer"],
  authors: [{ name: "Connect 4 Team" }],
  openGraph: {
    title: "Connect 4 | Premium Strategy Game",
    description: "High-fidelity minimalist Connect 4 experience.",
    url: "https://connect4-premium.vercel.app",
    siteName: "Connect 4",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect 4 | Premium Strategy Game",
    description: "High-fidelity minimalist Connect 4 experience.",
    images: ["/icon.png"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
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
