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
  title: "Museum of the World",
  description: "An interactive experience through time, continents and cultures.",
};

import { MuseumProvider } from "@/context/MuseumContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <base href="/" />
        <link rel="stylesheet" href="/css/main.css" />
        <link rel="stylesheet" href="/css/intro.css" />
        <link rel="stylesheet" href="/css/object.css" />
        <link rel="stylesheet" href="/css/object-hover.css" />
      </head>
      <body className="min-h-full flex flex-col">
        <MuseumProvider>{children}</MuseumProvider>
      </body>
    </html>
  );
}
