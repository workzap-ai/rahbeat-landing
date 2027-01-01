import type { Metadata } from "next";
import { Pay } from "@/components/Pay";
import { Page } from "@/components/Page";

export const metadata: Metadata = { title: "Pay for Rehbar", robots: { index: false }, referrer: "no-referrer" };

export default function Route() {
  return <Page><Pay /></Page>;
}
