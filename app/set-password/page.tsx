import type { Metadata } from "next";
import { SetPassword } from "@/components/SetPassword";
import { Page } from "@/components/Page";

export const metadata: Metadata = { title: "Set your Rehbar password", robots: { index: false }, referrer: "no-referrer" };

export default function Route() {
  return <Page><SetPassword /></Page>;
}
