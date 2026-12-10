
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
    icons: {
    icon: "/icon.png",
  },
  title: "Sembalun Adventure | Rinjani Trekking & Lombok Tours",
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
  openGraph: {
    title: "Sembalun Adventure | Explore Lombok",
    description:
      "Explore Mount Rinjani, beautiful hills, and authentic village experiences in Sembalun, Lombok.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
