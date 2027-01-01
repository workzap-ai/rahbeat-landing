"use client";

import { useEffect, useRef, useState } from "react";
import { help } from "@/lib/links";
import { post, Refused, reloadOnNewLink, type Bill, type Method } from "@/lib/pay";

const NAMES = { easypaisa: "Easypaisa", jazzcash: "JazzCash", bank: "Bank transfer" };
const TYPES = ["image/jpeg", "image/png", "image/webp"];
const rs = (bill: Bill, n: number) => `${bill.currency === "PKR" ? "Rs" : bill.currency} ${n.toLocaleString("en-US")}`;
const today = () => new Date().toLocaleDateString("en-CA");
const Support = ({ about, children }: { about: string; children: React.ReactNode }) => <a href={help(about)} target="_blank" rel="noopener noreferrer">{children}</a>;

export function Pay() {
  const [token, setToken] = useState("");
  const [months, setMonths] = useState(1);
  const [bill, setBill] = useState<Bill | null>(null);
  const [problem, setProblem] = useState<"" | "link" | "network">("");
  const [again, setAgain] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => setToken(window.location.hash.slice(1)), []);
  useEffect(reloadOnNewLink, []);
  useEffect(() => {
    if (!token) return;
    let stale = false;
    post<Bill>("pay/view", { token, months }).then(
      (b) => { if (!stale) { setBill(b); setProblem(""); } },
      (e) => { if (!stale) setProblem(e instanceof Refused && e.status === 404 ? "link" : "network"); },
    );
    return () => { stale = true; };
  }, [token, months, round]);
  useEffect(() => { if (!window.location.hash) setProblem("link"); }, []);

  if (problem === "link") return <div className="card"><h1>This link does not work</h1><p>It may be old. A payment link lasts 14 days.</p><a className="btn" href={help("Please send me a new payment link")} target="_blank" rel="noopener noreferrer">Ask for a new link on WhatsApp</a></div>;
  if (problem) return <div className="card"><h1>Your bill did not load</h1><p>Check your internet and try again.</p><button type="button" className="btn" onClick={() => setRound(round + 1)}>Try again</button></div>;
  if (!bill) return <div className="card" role="status">Loading your bill…</div>;

  const paying = bill.state === "to_pay" || (bill.state === "rejected" && again);
  return (
    <>
      <h1>{bill.state === "confirmed" ? "Payment confirmed" : bill.state === "being_checked" ? "We have your receipt" : "Pay for Rehbar"}</h1>
      <div className="card bill">
        <p className="for">For <strong>{bill.businessName}</strong></p>
        <p className="sum">{rs(bill, bill.amount)}</p>
        <dl>
          <dt>What it is</dt><dd>Rehbar, the app for your salespeople and field visit staff</dd>
          <dt>Employees</dt><dd>{bill.employees}</dd>
          <dt>Price each month</dt><dd>{rs(bill, bill.unitPrice)} per employee</dd>
          <dt>Period</dt><dd>{bill.months} {bill.months === 1 ? "month" : "months"}, starting when we confirm your first payment</dd>
        </dl>
        {paying && (
          <label>Pay for
            <select value={months} onChange={(e) => setMonths(Number(e.target.value))}>
              {[1, 3, 6, 12].map((n) => <option key={n} value={n}>{n} {n === 1 ? "month" : "months"}</option>)}
            </select>
          </label>
        )}
      </div>

      {bill.state === "being_checked" && <div className="card"><p>A person checks that the money arrived in our account. When it is confirmed, we send you a link on WhatsApp to set your password.</p></div>}
      {bill.state === "confirmed" && <div className="card"><p>Thank you. Look on WhatsApp for your link to set your password. <Support about="I paid and need my sign-in link">Not there? Write to us.</Support></p></div>}
      {bill.state === "rejected" && !again && (
        <div className="card warn">
          <p><strong>We could not accept this receipt.</strong> {bill.reason}</p>
          <button type="button" className="btn" onClick={() => setAgain(true)}>Send a new receipt</button>
        </div>
      )}
      {paying && (bill.methods.length === 0
        ? <div className="card warn"><p>Payment details are not set up yet. <Support about="Where do I send my payment?">Ask us on WhatsApp.</Support></p></div>
        : <Send token={token} bill={bill} sent={() => { setAgain(false); setRound(round + 1); window.scrollTo(0, 0); }} />)}

      <section className="card">
        <h2>How your payment is checked</h2>
        <ol>
          <li>You send the money from your own Easypaisa, JazzCash or bank app.</li>
          <li>You upload the receipt here with its transaction ID.</li>
          <li>A person checks that the money arrived. A screenshot alone is not enough.</li>
          <li>After that we send your sign-in link on WhatsApp.</li>
        </ol>
        <p>We never ask for your PIN, password or OTP. <Support about="I have a question about my payment">Questions? Write to us on WhatsApp.</Support></p>
      </section>
    </>
  );
}

function Send({ token, bill, sent }: { token: string; bill: Bill; sent: () => void }) {
  const [method, setMethod] = useState(bill.methods[0].method);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const requestId = useRef("");
  const chosen = bill.methods.find((m) => m.method === method) ?? bill.methods[0];

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const file = form.get("file") as File;
    const transactionId = String(form.get("txn") ?? "").trim();
    const paidOn = String(form.get("paid") ?? "");
    const wrong = !file?.size ? "Choose the receipt picture."
      : !TYPES.includes(file.type) || file.size > 5 * 1024 * 1024 ? "Use a JPG, PNG or WebP picture up to 5 MB."
      : !/^[A-Za-z0-9 _./-]{4,60}$/.test(transactionId) ? "Write the transaction ID as it is on your receipt."
      : !paidOn ? "Choose the date you paid." : paidOn > today() ? "The date you paid cannot be in the future." : "";
    setError(wrong);
    if (wrong) return;
    setBusy(true);
    try {
      const to = await post<{ path: string; uploadUrl: string }>("pay/receipt-upload", { token, contentType: file.type, bytes: file.size });
      const put = await fetch(to.uploadUrl, { method: "PUT", body: file, headers: { "content-type": file.type } });
      if (!put.ok) return setError("The picture did not upload. Try again.");
      requestId.current ||= crypto.randomUUID();
      await post("pay/receipt", { token, requestId: requestId.current, months: bill.months, method: chosen.method, transactionId, paidOn, path: to.path });
      sent();
    } catch (x) {
      setError(x instanceof Refused && x.message ? x.message : "This did not go through. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="card">
        <h2>1. Send {rs(bill, bill.amount)}</h2>
        <div className="picks" role="group" aria-label="How you will pay">
          {bill.methods.map((m) => <button type="button" key={m.method} aria-pressed={m.method === chosen.method} onClick={() => setMethod(m.method)}>{NAMES[m.method]}</button>)}
        </div>
        <Details key={chosen.method} m={chosen} />
      </section>
      <section className="card">
        <h2>2. Upload your receipt</h2>
        <form onSubmit={send} noValidate>
          <label>Photo or screenshot of the receipt<input name="file" type="file" accept={TYPES.join(",")} /></label>
          <label>Transaction ID (written on your receipt)<input name="txn" autoComplete="off" maxLength={60} /></label>
          <label>Date you paid<input name="paid" type="date" max={today()} defaultValue={today()} /></label>
          {error && <p className="bad" role="alert">{error}</p>}
          <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send receipt"}</button>
        </form>
      </section>
    </>
  );
}

function Details({ m }: { m: Method }) {
  const [copied, setCopied] = useState("");
  const rows: [string, string | null][] = [["Bank", m.bankName], ["Account name", m.accountTitle], [m.method === "bank" ? "Account number" : "Mobile number", m.accountNumber], ["IBAN", m.iban]];
  return (
    <>
      {rows.map(([label, value]) => value && (
        <div className="pay-row" key={label}>
          <span><small>{label}</small><strong>{value}</strong></span>
          <button type="button" className="btn ghost" aria-label={`Copy ${label}`} onClick={() => navigator.clipboard.writeText(value).then(() => setCopied(label), () => {})}>{copied === label ? "Copied" : "Copy"}</button>
        </div>
      ))}
      {m.instruction && <p>{m.instruction}</p>}
      {m.paymentLink?.startsWith("https://") && <a className="btn ghost" href={m.paymentLink} target="_blank" rel="noopener noreferrer">Open the payment page</a>}
      {m.qrUrl && <img className="qr" src={m.qrUrl} alt={`${NAMES[m.method]} payment code`} />}
    </>
  );
}
