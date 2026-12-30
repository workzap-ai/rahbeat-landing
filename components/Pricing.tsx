"use client";

import { useRef, useState } from "react";
import { gsap, useMotion } from "@/lib/motion";
import { rs } from "@/lib/trades";
import { Count } from "./Count";

// Owner's rule: 1,500 for each employee; from 5 employees, 10% off.
const PRICE = 1500;
const FROM = 5;
const OFF = 0.1;
const each = (n: number) => (n >= FROM ? PRICE * (1 - OFF) : PRICE);

export function Pricing() {
  const root = useRef<HTMLElement>(null);
  const [n, setN] = useState(5);

  useMotion(root, () => {
    gsap.from(".price-card, .price table tr", { y: 50, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 75%" } });
  });

  return (
    <section className="price" id="pricing" ref={root} aria-labelledby="price-h">
      <div className="head">
        <span className="tag">For you, the owner</span>
        <h2 id="price-h">Simple price per employee</h2>
        <p>Pay for each salesperson or visit employee who uses the app. Teams of {FROM} or more get {OFF * 100}% off every employee.</p>
      </div>
      <div className="price-grid">
        <div className="price-card">
          <label htmlFor="team">How many employees?</label>
          <output htmlFor="team">{n}</output>
          <input id="team" type="range" min={1} max={50} value={n} onChange={(e) => setN(Number(e.target.value))} />
          {n >= FROM && <b className="off big">{OFF * 100}% discount applied</b>}
          <p className="total"><Count to={n * each(n)} show={rs} /><small>per month</small></p>
          <p className={`saving${n >= FROM ? " on" : ""}`} aria-live="polite">
            {n >= FROM ? `${rs(each(n))} each. You save ${rs(n * (PRICE - each(n)))} a month.` : `${rs(PRICE)} each. Add ${FROM - n} more to get ${OFF * 100}% off.`}
          </p>
          <a className="btn" href="#demo">Get a demo</a>
        </div>
        <table>
          <caption>Price per month <b className="off">{OFF * 100}% discount from {FROM} employees</b></caption>
          <thead><tr><th scope="col">Employees</th><th scope="col">Discount</th><th scope="col">Each</th><th scope="col">Total</th></tr></thead>
          <tbody>
            {[1, 2, 5, 10, 25].map((k) => (
              <tr key={k} className={k >= FROM ? "deal" : ""}>
                <th scope="row">{k}</th>
                <td>{k >= FROM ? <b className="off">{OFF * 100}% off</b> : <span className="none">No discount</span>}</td>
                <td>{k >= FROM && <s>{rs(PRICE)}</s>}{rs(each(k))}</td>
                <td>{rs(k * each(k))}{k >= FROM && <small>You save {rs(k * (PRICE - each(k)))}</small>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
