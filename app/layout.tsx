import type { Metadata, Viewport } from "next";
import { Quicksand, Playfair_Display } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A Story Written Just For You 💕",
  description: "An interactive romantic journey leading to a special question...",
  keywords: ["valentine", "love", "romantic", "story", "confession"],
  authors: [{ name: "Your Secret Admirer" }],
  openGraph: {
    title: "A Story Written Just For You 💕",
    description: "Someone has a special question to ask...",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A Story Written Just For You 💕",
    description: "Someone has a special question to ask...",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FF6B9D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/heart-icon.svg" />
      </head>
      <body className={`${quicksand.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
