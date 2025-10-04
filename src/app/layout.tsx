import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ToneGrid - Music Apps & Tools for Musicians",
  description: "ToneGridは、ミュージシャンの創作活動を支援する革新的なアプリケーションやツールを開発しています。",
  keywords: "ToneGrid, ミュージシャン, 音楽アプリ, 作曲ツール, DAW, 音楽制作, レコーディング",
  authors: [{ name: "ToneGrid" }],
  creator: "ToneGrid",
  publisher: "ToneGrid",
  openGraph: {
    title: "ToneGrid - Music Apps & Tools for Musicians",
    description: "ToneGridは、ミュージシャンの創作活動を支援する革新的なアプリケーションやツールを開発しています。",
    url: "https://tonegrid.com",
    siteName: "ToneGrid",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ToneGrid - Music Apps & Tools for Musicians",
    description: "ToneGridは、ミュージシャンの創作活動を支援する革新的なアプリケーションやツールを開発しています。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
