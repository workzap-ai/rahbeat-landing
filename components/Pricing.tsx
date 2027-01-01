"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useMotion } from "@/lib/motion";
import { API } from "@/lib/lead";
import { help } from "@/lib/links";
import { rs } from "@/lib/trades";
import { Count } from "./Count";

// Owner's rule: 1,500 for each employee; from 5 employees, 10% off. The super admin can change it, so the
// figures are read from the server; these stay when the read fails.
const DEFAULT = { price: 1500, from: 5, percent: 10 };
const whole = (v: unknown, min: number, max: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;

function usePrice() {
  const [rate, setRate] = useState(DEFAULT);
  useEffect(() => {
    fetch(`${API}/api/rb/v1/public/price`, { signal: AbortSignal.timeout(8000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && whole(d.pricePerEmployee, 1, 10_000_000) && whole(d.discountFrom, 1, 10_000) && whole(d.discountPercent, 0, 99))
          setRate({ price: d.pricePerEmployee, from: d.discountFrom, percent: d.discountPercent });
      })
      .catch(() => {});
  }, []);
  return rate;
}

export function Pricing() {
  const root = useRef<HTMLElement>(null);
  const [n, setN] = useState(5);
  const { price: PRICE, from: FROM, percent } = usePrice();
  const deal = (k: number) => percent > 0 && k >= FROM;
  const each = (k: number) => (deal(k) ? Math.round(PRICE * (1 - percent / 100)) : PRICE);

  useMotion(root, () => {
    gsap.from(".price-card, .price table tr", { y: 50, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 75%" } });
  });

  return (
    <section className="price" id="pricing" ref={root} aria-labelledby="price-h">
      <div className="head">
        <span className="tag">For you, the owner</span>
        <h2 id="price-h">Simple price per employee</h2>
        <p>Pay for each salesperson or visit employee who uses the app. {percent > 0 && ` Teams of ${FROM} or more get ${percent}% off every employee.`}</p>
      </div>
      <div className="price-grid">
        <div className="price-card">
          <label htmlFor="team">How many employees?</label>
          <output htmlFor="team">{n}</output>
          <input id="team" type="range" min={1} max={50} value={n} onChange={(e) => setN(Number(e.target.value))} />
          {deal(n) && <b className="off big">{percent}% discount applied</b>}
          <p className="total"><Count to={n * each(n)} show={rs} /><small>per month</small></p>
          <p className={`saving${deal(n) ? " on" : ""}`} aria-live="polite">
            {deal(n) ? `${rs(each(n))} each. You save ${rs(n * (PRICE - each(n)))} a month.` : percent > 0 ? `${rs(PRICE)} each. Add ${FROM - n} more to get ${percent}% off.` : `${rs(PRICE)} each.`}
          </p>
          <div className="price-acts">
            <a className="btn" href={help(`I want to subscribe\nEmployees: ${n}\nName: \nBusiness name: `)} target="_blank" rel="noopener noreferrer">Subscribe on WhatsApp</a>
            <a className="btn ghost" href="#demo">Get a demo</a>
          </div>
        </div>
        <table>
          <caption>Price per month {percent > 0 && <b className="off">{percent}% discount from {FROM} employees</b>}</caption>
          <thead><tr><th scope="col">Employees</th><th scope="col">Discount</th><th scope="col">Each</th><th scope="col">Total</th></tr></thead>
          <tbody>
            {[...new Set([1, 2, FROM, 10, 25])].sort((a, b) => a - b).map((k) => (
              <tr key={k} className={deal(k) ? "deal" : ""}>
                <th scope="row">{k}</th>
                <td>{deal(k) ? <b className="off">{percent}% off</b> : <span className="none">No discount</span>}</td>
                <td>{deal(k) && <s>{rs(PRICE)}</s>}{rs(each(k))}</td>
                <td>{rs(k * each(k))}{deal(k) && <small>You save {rs(k * (PRICE - each(k)))}</small>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol className="pay-steps" aria-label="How you pay">
        <li><b>Subscribe on WhatsApp</b>We agree your team size and send you a payment link.</li>
        <li><b>Pay and upload the receipt</b>Easypaisa, JazzCash or bank. A person checks the money arrived.</li>
        <li><b>Set your password</b>Sign in on the website and see your team.</li>
      </ol>
    </section>
  );
}
