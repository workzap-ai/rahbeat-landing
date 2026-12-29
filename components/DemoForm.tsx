"use client";

import { useState } from "react";

// pi, Workzap's WhatsApp agent, as listed on workzap.ai/contact. Every enquiry starts there.
const WHATSAPP = "17111374618";
const TOPICS = ["Ask for a demo", "Get support"];

/** Writes the message for you and opens WhatsApp. Nothing is stored or sent by this page. */
export function DemoForm() {
  const [href, setHref] = useState("");

  function open(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Rehbar: ${d.get("topic")}\nName: ${d.get("name")}\nBusiness: ${d.get("business")}\nCity: ${d.get("city")}\nEmployees: ${d.get("employees")}\nLanguage: ${d.get("language")}\n${d.get("note") || ""}`.trim();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    setHref(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={open} onChange={() => setHref("")}>
      <fieldset>
        <legend>What do you need?</legend>
        {TOPICS.map((t, i) => (
          <label className="chip" key={t}>
            <input type="radio" name="topic" value={t} defaultChecked={i === 0} />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>
      <label>Your name<input name="name" required autoComplete="name" maxLength={80} /></label>
      <label>Business<input name="business" required autoComplete="organization" maxLength={80} /></label>
      <label>City<input name="city" required autoComplete="address-level2" maxLength={60} /></label>
      <label>Employees who need the app<input name="employees" type="number" inputMode="numeric" min={1} max={100000} required /></label>
      <fieldset>
        <legend>Preferred language</legend>
        {["English", "Urdu"].map((l, i) => (
          <label className="chip" key={l}>
            <input type="radio" name="language" value={l} defaultChecked={i === 0} />
            <span>{l}</span>
          </label>
        ))}
      </fieldset>
      <label className="wide">Message (optional)<textarea name="note" rows={3} maxLength={500} /></label>
      <button className="btn wide" type="submit">Open WhatsApp</button>
      <p className="wide hint" aria-live="polite">
        {href ? <>WhatsApp did not open? <a href={href} target="_blank" rel="noopener noreferrer">Open the chat</a>.</> : "Your message goes to pi, Workzap’s AI assistant on WhatsApp. You press send there."}
      </p>
    </form>
  );
}
