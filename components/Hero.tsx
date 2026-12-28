"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

const CYCLE = ["home", "travel", "visit", "order", "payment"];

/** Three real design screens standing on a route that draws itself. The middle one walks through a visit. */
export function HeroArt() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setAt((i) => (i + 1) % CYCLE.length), 2600);
    return () => clearInterval(t);
  }, []);

  // the phones lean towards the pointer
  const lean = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = (e: React.PointerEvent<HTMLElement>) => e.currentTarget.removeAttribute("style");

  return (
    <figure className="art" onPointerMove={lean} onPointerLeave={rest}>
      <svg className="road" viewBox="0 0 600 560" aria-hidden="true">
        <path pathLength={1} d="M20 500C140 520 90 380 200 370S330 470 420 390 380 190 480 160 560 90 580 40" />
        {[[20, 500], [200, 370], [420, 390], [480, 160], [580, 40]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="11" style={{ animationDelay: `${0.4 + i * 0.45}s` }} />
        ))}
        <circle className="rider" r="9">
          <animateMotion dur="6s" repeatCount="indefinite" path="M20 500C140 520 90 380 200 370S330 470 420 390 380 190 480 160 560 90 580 40" />
        </circle>
      </svg>
      {["Checked in at Sana Traders", "Order Rs 18,600 sent", "Payment Rs 8,000 recorded"].map((t, i) => (
        <span key={t} className={`toast t${i}`} aria-hidden="true">{t}</span>
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="side left" src={asset("/shots/rep-start.webp")} width={370} height={772} alt="" />
      <div className="main">
        {CYCLE.map((id, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={id} className={i === at ? "on" : ""} src={asset(`/shots/rep-${id}.webp`)} width={370} height={772} alt={i === at ? "Design preview of the field app" : ""} />
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="side right" src={asset("/shots/rep-order.webp")} width={370} height={772} alt="" />
      <figcaption>Design preview</figcaption>
    </figure>
  );
}
