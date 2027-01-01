"use client";

import { useState } from "react";
import { saveLead } from "@/lib/lead";
import { WHATSAPP } from "@/lib/links";
import { Phone } from "./Phone";

/** Writes the message for you, keeps your name and number so we can call back, and opens WhatsApp. */
export function SupportForm() {
  const [href, setHref] = useState("");

  function open(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Rehbar website enquiry\nName: ${d.get("name")}\nBusiness name: ${d.get("business")}\nWhat I need: ${d.get("need")}`;
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    saveLead(d);
    setHref(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={open} onChange={() => setHref("")}>
      <label>Your name<input name="name" required autoComplete="name" maxLength={80} /></label>
      <label>Business name<input name="business" required autoComplete="organization" maxLength={80} /></label>
      <Phone />
      <label className="wide">What do you need?<textarea name="need" rows={3} required maxLength={500} /></label>
      <button className="btn wide" type="submit">Open WhatsApp</button>
      <p className="wide hint">We will contact you on this number.</p>
      <p className="wide hint" aria-live="polite">
        {href ? <>WhatsApp did not open? <a href={href} target="_blank" rel="noopener noreferrer">Open the chat</a>. Then press Send.</> : "WhatsApp opens with your message written. Press Send there."}
      </p>
    </form>
  );
}
