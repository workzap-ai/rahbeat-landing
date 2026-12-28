"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { Slide } from "./Slide";

const rs = (n: number) => `Rs ${n.toLocaleString("en-US")}`;

export function StartDay() {
  const checks = ["Location sharing agreed", "Precise location", "Location all the time", "Notifications"];
  const [step, setStep] = useState(0);
  const on = step > checks.length;
  useEffect(() => {
    if (step < 1 || step > checks.length) return;
    const t = setTimeout(() => setStep(step + 1), 380);
    return () => clearTimeout(t);
  }, [step, checks.length]);
  return (
    <div className="card">
      <p className="card-h">{on ? "On duty. Your manager can see the route." : "Four checks, once"}</p>
      <ul className="checks">
        {checks.map((c, i) => <li key={c} className={step > i + 1 ? "ok" : ""}><i>{step > i + 1 ? "✓" : i + 1}</i>{c}</li>)}
      </ul>
      <button type="button" className="act" onClick={() => setStep(step ? 0 : 1)}>{step ? "Run again" : "Start my day"}</button>
    </div>
  );
}

export function CheckIn() {
  const [inside, setInside] = useState(false);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (!inside) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [inside]);
  return (
    <div className="card">
      <p className="card-h">Khan Brothers Traders</p>
      <p className="card-s">24 Market Street, Imran Siddiqui</p>
      <p className="big">{inside ? `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}` : "Rs 45,000"}</p>
      <p className="card-s">{inside ? "Time at the shop" : "Money open"}</p>
      <ul className="bills">
        <li><span>Bill INV-2418<small>25 days late</small></span><b>Rs 30,000</b></li>
        <li><span>Bill INV-2431<small>Due</small></span><b>Rs 15,000</b></li>
      </ul>
      <Slide label="Slide to check in" doneLabel="Checked in" done={inside} onDone={() => setInside(true)} />
    </div>
  );
}

const GOODS = [
  { img: 1, name: "Glass mug, 300 ml", price: 250 },
  { img: 3, name: "Steel kettle, 3 L", price: 480 },
  { img: 2, name: "Cup and saucer set", price: 0 },
];

export function TakeOrder() {
  const [qty, setQty] = useState([24, 0, 0]);
  const [sent, setSent] = useState(false);
  const total = GOODS.reduce((s, g, i) => s + g.price * qty[i], 0);
  const pending = GOODS.some((g, i) => !g.price && qty[i] > 0);
  const add = (i: number, d: number) => { setSent(false); setQty(qty.map((q, j) => (j === i ? Math.max(0, q + d) : q))); };
  return (
    <div className="card">
      <p className="card-h">New order</p>
      <ul className="goods">
        {GOODS.map((g, i) => (
          <li key={g.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/products/${g.img}.jpg`)} width={480} height={480} alt="" loading="lazy" />
            <span>{g.name}<small>{g.price ? `${rs(g.price)} per pc` : "Price pending"}</small></span>
            <div className="step">
              <button type="button" onClick={() => add(i, -6)} aria-label={`Fewer: ${g.name}`}>−</button>
              <output>{qty[i]}</output>
              <button type="button" onClick={() => add(i, 6)} aria-label={`More: ${g.name}`}>+</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="total"><span>Total{pending ? ", plus items with price pending" : ""}</span><b>{rs(total)}</b></p>
      <Slide label="Slide to send the order" doneLabel="Order sent to the office" done={sent} onDone={() => total + Number(pending) > 0 && setSent(true)} />
    </div>
  );
}

export function TakePayment() {
  const [amount, setAmount] = useState(20000);
  const [way, setWay] = useState("Cash");
  const [saved, setSaved] = useState(false);
  return (
    <div className="card">
      <p className="card-h">Payment from Khan Brothers</p>
      <p className="big">{rs(amount)}</p>
      <div className="chips" role="group" aria-label="Amount">
        {[5000, 20000, 45000].map((a) => <button type="button" key={a} aria-pressed={a === amount} onClick={() => { setAmount(a); setSaved(false); }}>{rs(a)}</button>)}
      </div>
      <div className="chips" role="group" aria-label="Paid by">
        {["Cash", "Cheque", "Bank"].map((w) => <button type="button" key={w} aria-pressed={w === way} onClick={() => { setWay(w); setSaved(false); }}>{w}</button>)}
      </div>
      <Slide label="Slide to save" doneLabel="Saved as RC-000151" done={saved} onDone={() => setSaved(true)} />
      <p className="card-s">{saved ? `${rs(45000 - amount)} still open` : "Rs 45,000 open"}</p>
    </div>
  );
}

const DAYS = [["Tue", 29800], ["Wed", 41900], ["Thu", 27600], ["Fri", 45900], ["Sat", 41200]] as const;

export function Numbers() {
  const [day, setDay] = useState<number | null>(null);
  return (
    <div className="card">
      <p className="card-h">{day === null ? "This week" : DAYS[day][0]}</p>
      <p className="big">{rs(day === null ? 186400 : DAYS[day][1])}</p>
      <p className="card-s">Orders taken. Tap a day.</p>
      <div className="bars">
        {DAYS.map(([d, v], i) => (
          <button type="button" key={d} aria-pressed={day === i} aria-label={`${d}: ${rs(v)}`} onClick={() => setDay(day === i ? null : i)}>
            <i style={{ height: `${(v / 45900) * 100}%` }} />
            {d}
          </button>
        ))}
      </div>
      <dl className="stats"><div><dt>Collected</dt><dd>Rs 92,500</dd></div><div><dt>Visits</dt><dd>27</dd></div><div><dt>Orders</dt><dd>14</dd></div></dl>
    </div>
  );
}
