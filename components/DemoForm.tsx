"use client";

import { useState } from "react";
import { saveLead } from "@/lib/lead";
import { CityPick } from "./CityPick";
import { Phone } from "./Phone";

// pi, Workzap's WhatsApp agent, as listed on workzap.ai/contact. Every enquiry starts there.
export const WHATSAPP = "17111374618";
const OTHER = "Other";
const BUSINESS_TYPES = ["Distributor", "Wholesaler", "Manufacturer", "FMCG and food", "Pharmaceutical", "Electronics", "Cosmetics and personal care", "Building materials"];

/** A list to choose from; "Other" opens a box to type what is not in it. */
function Pick({ name, label, list }: { name: string; label: string; list: string[] }) {
  const [value, setValue] = useState("");
  return (
    <>
      <label>{label}
        <select name={name} required value={value} onChange={(e) => setValue(e.target.value)}>
          <option value="" disabled>Choose one</option>
          {[...list, OTHER].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      {value === OTHER && <label className="wide">{label} (type it)<input name={`${name}-other`} required maxLength={60} /></label>}
    </>
  );
}

/** Writes the message for you, keeps the enquiry so we can call back, and opens WhatsApp. */
export function DemoForm() {
  const [href, setHref] = useState("");

  function open(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const picked = (name: string) => d.get(name) === OTHER ? d.get(`${name}-other`) : d.get(name);
    const text = `Rehbar: Ask for a demo\nName: ${d.get("name")}\nBusiness name: ${d.get("business")}\nBusiness type: ${picked("type")}\nCity: ${d.get("city")}\nEmployees: ${d.get("employees")}\nLanguage: ${d.get("language")}\n${d.get("note") || ""}`.trim();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    saveLead(d, { businessType: picked("type"), city: d.get("city"), employees: Number(d.get("employees")) });
    setHref(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={open} onChange={() => setHref("")}>
      <label>Your name<input name="name" required autoComplete="name" maxLength={80} /></label>
      <label>Business name<input name="business" required autoComplete="organization" maxLength={80} /></label>
      <Phone />
      <Pick name="type" label="Business type" list={BUSINESS_TYPES} />
      <CityPick />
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
      <p className="wide hint">We will contact you on this number.</p>
      <p className="wide hint" aria-live="polite">
        {href ? <>WhatsApp did not open? <a href={href} target="_blank" rel="noopener noreferrer">Open the chat</a>.</> : "Your message goes to pi, Workzap’s AI assistant on WhatsApp. You press send there."}
      </p>
    </form>
  );
}
