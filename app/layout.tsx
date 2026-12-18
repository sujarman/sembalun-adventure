
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StructuredData from "./structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sembalun-adventure.vercel.app"),

  applicationName: "Sembalun Adventure",

  title: {
    default: "Sembalun Adventure | Rinjani Trekking & Lombok Tours",
    template: "%s | Sembalun Adventure",
  },

  description:
    "Discover Mount Rinjani trekking, Sembalun hiking, and authentic village tours with local guides in Lombok, Indonesia.",

  keywords: [
    "Sembalun Adventure",
    "Mount Rinjani Trekking",
    "Sembalun Tour",
    "Lombok Hiking",
    "Sembalun Local Guide",
    "Lombok Tourism",
  ],

  icons: {
    icon: "/icon.png",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Sembalun Adventure | Explore Lombok",
    description:
      "Explore Mount Rinjani, beautiful hills, and authentic village experiences in Sembalun, Lombok.",
    siteName: "Sembalun Adventure",
    type: "website",
    url: "https://sembalun-adventure.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  <StructuredData />
  {children}
</body>
    </html>
  );
}
