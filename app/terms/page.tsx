import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { help, PRIVACY } from "@/lib/links";

export const metadata: Metadata = { title: "Terms: Rehbar by Workzap", robots: { index: false } };

export default function Terms() {
  return (
    <Page>
      <h1>Terms of use</h1>
      <p className="draft">Draft for the owner to approve. Not yet in force.</p>
      <div className="card">
        <h2>The service</h2>
        <p>Rehbar, by Workzap, lets a company&apos;s salespeople and field visit staff record their work on a phone, and lets the company see it. It is still being built, and features can change.</p>

        <h2>Accounts</h2>
        <p>Give correct details, keep passwords private and give sign-ins only to your own team. Tell us if you think someone else is using one.</p>

        <h2>Your duties to your team</h2>
        <p>Rehbar records location and photos of employees at work. Before they use it, your company must tell them so and have whatever consent the law requires.</p>

        <h2>Price and payment</h2>
        <p>The price is per employee, as shown on the website and on your bill at the time you pay. You pay by Easypaisa, JazzCash or bank transfer and upload the receipt. Your payment counts once a person has confirmed that the money arrived. If the next payment is not made within 7 days after your paid time ends, your company&apos;s use of Rehbar is paused until you pay. Paused days are not charged, and your records are not deleted.</p>

        <h2>Fair use</h2>
        <p>Do not use Rehbar to break the law, to follow people outside their work, to send false receipts or records, or to try to get into another company&apos;s data.</p>

        <h2>Your data</h2>
        <p>The records your company enters belong to your company. How data is handled is in the <a href={PRIVACY}>privacy policy</a>.</p>

        <h2>Questions</h2>
        <p><a href={help("I have a question about the terms")} target="_blank" rel="noopener noreferrer">Write to us on WhatsApp.</a></p>
      </div>
    </Page>
  );
}
