"use client";

import { useEffect, useRef, useState } from "react";
import { Device, Screen } from "./Device";
import { Sky } from "./Sky";
import { gsap, SplitText, useMotion } from "@/lib/motion";

const CYCLE = ["home", "travel", "visit", "order", "cheque"];

/** A row of simple rooftops with windows. Drawn here, not copied from anywhere. */
export function Skyline({ className, seed = 0 }: { className: string; seed?: number }) {
  return (
    <svg className={`skyline ${className}`} viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const x = i * 92 - 10, h = 60 + (((i + seed) * 53) % 120), y = 200 - h;
        return (
          <g key={i}>
            <path d={(i + seed) % 3 === 0 ? `M${x} 200V${y}l39 -26l39 26V200z` : `M${x} 200V${y}h78V200z`} />
            {[0, 1].flatMap((c) => Array.from({ length: Math.floor((h - 20) / 34) }, (_, r) => <rect key={`${c}-${r}`} x={x + 14 + c * 34} y={y + 14 + r * 34} width="16" height="18" rx="3" />))}
          </g>
        );
      })}
    </svg>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setAt((i) => (i + 1) % CYCLE.length), 2400);
    return () => clearInterval(t);
  }, []);

  useMotion(root, () => {
    const split = SplitText.create(".pitch h1 .line", { type: "words,chars", mask: "words", wordsClass: "w" });
    const intro = gsap.timeline({ delay: 1.15, defaults: { ease: "expo.out" } });
    intro
      .from(split.chars, { yPercent: 115, rotate: 14, duration: 1, stagger: 0.035 })
      .from(".pitch > :not(h1)", { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.35)
      .from(".fly-mid", { y: 420, z: -500, rotationX: 55, autoAlpha: 0, duration: 1.4 }, 0.15)
      .from(".fly-left", { x: 220, y: 200, z: -700, rotationY: 80, autoAlpha: 0, duration: 1.4 }, 0.35)
      .from(".fly-right", { x: -220, y: 200, z: -700, rotationY: -80, autoAlpha: 0, duration: 1.4 }, 0.45)
      .from(".trail path", { drawSVG: 0, duration: 1.8, ease: "power2.inOut" }, 0.4)
      .from(".trail .pin-dot", { scale: 0, transformOrigin: "50% 50%", ease: "back.out(3)", duration: 0.5, stagger: 0.25 }, 0.7)
      .from(".sun", { yPercent: 160, duration: 2, ease: "power3.out" }, 0);

    // leaving the first screen: the phones open up and the town slides at different speeds
    const out = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 }, defaults: { ease: "none" } });
    out
      .to(".spread-left", { x: -140, y: -60, rotation: -16 }, 0)
      .to(".spread-right", { x: 140, y: -60, rotation: 16 }, 0)
      .to(".spread-mid", { y: 90, scale: 1.1, rotationY: -18 }, 0)
      .to(".pitch", { y: -110, autoAlpha: 0.15 }, 0)
      .to(".far-town", { yPercent: 38 }, 0)
      .to(".near-town", { yPercent: 14 }, 0)
      .to(".sun", { x: 180, y: -90 }, 0);
  });

  // the phones lean towards the pointer
  const lean = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget.querySelector(".lean"), { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 22, rotationX: ((e.clientY - r.top) / r.height - 0.5) * -16, duration: 0.6 });
  };

  return (
    <section className="hero" ref={root} onPointerMove={lean}>
      <div className="sun" aria-hidden="true" />
      <Sky birds />
      <Skyline className="far-town" seed={1} />
      <Skyline className="near-town" seed={4} />

      <div className="pitch">
        <h1 aria-label="Run your sales team from your phone">
          <span className="line" aria-hidden="true">Run your sales</span>
          <span className="line" aria-hidden="true">team from</span>
          <span className="line" aria-hidden="true">your phone</span>
        </h1>
        <p className="lead">Your salespeople visit shops, take orders and collect payments with Rehbar. You see each visit, order and rupee the same day, with one bike or a fleet of trucks.</p>
        <ul className="who">
          <li><b>Salesperson</b>Android app</li>
          <li><b>Owner</b>Phone app and website</li>
        </ul>
        <div className="cta"><a className="btn" href="#road">See a working day</a><a className="btn ghost" href="#demo">Get a demo</a></div>
      </div>

      <figure className="art">
        <div className="lean">
          {([["payment", "left"], ["or-home", "right"]] as const).map(([id, side]) => (
            <div key={side} className={`slot ${side} spread-${side}`}>
              <div className={`fly-${side}`}>
                <div className="bob"><Device os="ios"><Screen shot={id} alt="" /></Device></div>
              </div>
            </div>
          ))}
          <div className="slot mid spread-mid">
            <div className="fly-mid">
              <div className="bob">
                <Device os="droid">
                  <div className="stack">
                    {CYCLE.map((id, i) => (
                      <Screen key={id} shot={id} className={i === at ? "on" : i === (at + CYCLE.length - 1) % CYCLE.length ? "was" : ""} alt={i === at ? "Screens of the field app" : ""} />
                    ))}
                  </div>
                </Device>
              </div>
            </div>
          </div>
          {["Checked in at Sana Traders", "Order Rs 7,560 sent", "Payment Rs 12,500 recorded"].map((t, i) => <span key={t} className={`toast t${i}`} aria-hidden="true">{t}</span>)}
        </div>
        <svg className="trail" viewBox="0 0 600 80" aria-hidden="true">
          <path id="beat" d="M16 56C70 8 150 8 214 46S340 92 404 42 520 4 584 26" />
          {[[16, 56], [214, 46], [404, 42], [584, 26]].map(([x, y]) => <circle key={x} className="pin-dot" cx={x} cy={y} r="9" />)}
          <circle className="runner" r="7"><animateMotion dur="5s" begin="2.4s" repeatCount="indefinite"><mpath href="#beat" /></animateMotion></circle>
        </svg>
        <figcaption>Android in the middle. iPhone app coming</figcaption>
      </figure>
    </section>
  );
}
