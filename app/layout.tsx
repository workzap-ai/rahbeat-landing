import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { asset } from "@/lib/asset";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "Rehbar by Workzap: the app for salespeople and field visit staff",
  description: "Your salespeople and field visit staff record visits, photos, orders and payments on their phone, and you see it the same day. Still being built.",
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
