import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { asset } from "@/lib/asset";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "Rahbeat by Workzap: the app for field teams",
  description: "Visit records for teams in the field. Android first, iPhone coming.",
  icons: { icon: asset("/mark.svg") },
};
export const viewport: Viewport = { themeColor: "#bbd4f6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
