"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

const CYCLE = ["home", "travel", "visit", "order", "payment"];

/** Three real design screens standing on a route that draws itself. The middle one walks through a visit. */
export function HeroArt({ moving }: { moving: boolean }) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (!moving) return;
    const t = setInterval(() => setAt((i) => (i + 1) % CYCLE.length), 2600);
    return () => clearInterval(t);
  }, [moving]);

  return (
    <figure className="art">
      <svg className="road" viewBox="0 0 600 560" aria-hidden="true">
        <path pathLength={1} d="M20 500C140 520 90 380 200 370S330 470 420 390 380 190 480 160 560 90 580 40" />
        {[[20, 500], [200, 370], [420, 390], [480, 160], [580, 40]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="11" style={{ animationDelay: `${0.4 + i * 0.45}s` }} />
        ))}
      </svg>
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
