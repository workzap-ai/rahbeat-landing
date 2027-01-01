import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { help } from "@/lib/links";

export const metadata: Metadata = { title: "Privacy policy: Rehbar by Workzap", robots: { index: false } };

export default function Privacy() {
  return (
    <Page>
      <h1>Privacy policy</h1>
      <p className="draft">Draft for the owner to approve. Not yet in force.</p>
      <div className="card">
        <p>Rehbar is an app and website from Workzap for companies with salespeople and field visit staff. This page says what is collected and why.</p>

        <h2>Who decides about your team&apos;s data</h2>
        <p>The company that uses Rehbar decides who gets a sign-in and what its team records. If you are an employee, ask your company first.</p>

        <h2>What is collected</h2>
        <ul>
          <li><strong>When you ask about Rehbar:</strong> your name, business name, business type, city, number of employees and phone number.</li>
          <li><strong>Accounts:</strong> name, phone number, e-mail or Employee ID, and password (stored only in scrambled form).</li>
          <li><strong>Location:</strong> the app records an employee&apos;s location while their work day is started, also when the app is in the background. It is used for routes, distance, visits and attendance. The company sees it.</li>
          <li><strong>Camera and photos:</strong> profile photos, attendance selfies, shop and shelf photos, and photos of receipts or cheques.</li>
          <li><strong>Work records:</strong> shops and customers (names, phone numbers, addresses and map positions), visits, orders, payments collected, stock and notes.</li>
          <li><strong>Paying for Rehbar:</strong> the receipt picture, transaction ID, date and amount.</li>
          <li><strong>The phone:</strong> app version, and a token used to send notifications.</li>
          <li><strong>Messages to us:</strong> what you write to us on WhatsApp.</li>
        </ul>

        <h2>Services that help run Rehbar</h2>
        <p>The data is handled by service providers that host the website, database and files, show maps, send notifications and carry WhatsApp messages. Where an AI feature is used, such as reading a receipt or cheque photo or answering a question, that content is sent to an AI provider. An AI reading never confirms a payment; a person does.</p>

        <h2>Who can see it</h2>
        <p>Your company&apos;s owner, admins and managers, within what their role allows. Workzap staff when needed to run the service, to support you or to check a payment. We do not sell your data.</p>

        <h2>Your choices</h2>
        <p>You can ask for your data to be corrected or removed. Payment records may have to be kept. <a href={help("I have a privacy request")} target="_blank" rel="noopener noreferrer">Write to us on WhatsApp.</a></p>
      </div>
    </Page>
  );
}
