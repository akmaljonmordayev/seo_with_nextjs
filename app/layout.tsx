import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Modern online store",
  description: "A modern online store built with Next.js, featuring a sleek design and seamless shopping experience.",
  keywords: ['online store', 'e-commerce', 'Next.js', 'modern design', 'shopping experience'],
  openGraph:{
    title: "My Modern online store",
    description: "A modern online store built with Next.js, featuring a sleek design and seamless shopping experience.",
    url: "https://mymodernonlinestore.com",
    siteName: "My Modern Online Store",
    images: [
      {
        url: "https://mymodernonlinestore.com/og-image.jpg",
        alt: "My Modern Online Store - A sleek and modern shopping experience",
      },
    ], },
};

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
      <body className="min-h-full flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </body>
    </html>
  );
}
