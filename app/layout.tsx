import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { asset } from "@/lib/asset";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  title: "Rehbar by Workzap: run your sales team from your phone",
  description: "Visits, orders and payments from your field team, live. For small and large businesses. Still being built.",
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
