"use client";

import { useRef } from "react";
import { asset } from "@/lib/asset";
import { gsap, useMotion } from "@/lib/motion";

// Screenshots of the Android test build with demo data, the same four screens in both themes.
const SCREENS = [["home", "Home"], ["visits", "Visits"], ["orders", "Orders"], ["payments", "Payments"]];

/** Each phone wipes from Soft sky to Orange as you scroll. No switch: scrolling does it. */
export function Looks() {
  const root = useRef<HTMLElement>(null);

  useMotion(root, () => {
    gsap.from(".looks li", { y: (i) => 140 + i * 60, rotation: (i) => [-14, 8, -8, 14][i], autoAlpha: 0, ease: "power2.out", scrollTrigger: { trigger: ".looks ul", start: "top 95%", end: "top 55%", scrub: 0.6 } });
    gsap.utils.toArray<HTMLElement>(".looks li").forEach((li, i) => {
      gsap.fromTo(li.querySelector(".warm"), { clipPath: "polygon(0% 0%, 0% 0%, -45% 100%, -45% 100%)" },
        { clipPath: "polygon(0% 0%, 145% 0%, 100% 100%, -45% 100%)", ease: "none", scrollTrigger: { trigger: li, start: () => `top ${62 - i * 4}%`, end: () => `top ${22 - i * 4}%`, scrub: 0.5 } });
    });
    gsap.timeline({ scrollTrigger: { trigger: ".looks ul", start: "top 45%", end: "top 25%", scrub: 0.5 } })
      .to(root.current, { backgroundColor: "#ffe9da", ease: "none", duration: 1 }, 0)
      .to(".name-sky", { yPercent: -100, duration: 0.6 }, 0.3)
      .to(".name-orange", { yPercent: -100, duration: 0.6 }, 0.3);
  });

  return (
    <section className="looks" ref={root} aria-labelledby="looks-h">
      <div className="head">
        <span className="tag">Android test build, demo data</span>
        <h2 id="looks-h">One app, two looks</h2>
        <p className="names" aria-label="Soft sky and Orange"><span className="name-sky" aria-hidden="true">Soft sky</span><span className="name-orange" aria-hidden="true">Orange</span></p>
      </div>
      <ul>
        {SCREENS.map(([id, title]) => (
          <li key={id}>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/shots/sky-${id}.webp`)} width={432} height={768} alt={`${title} screen in the Soft sky theme`} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="warm" src={asset(`/shots/orange-${id}.webp`)} width={432} height={768} alt={`${title} screen in the Orange theme`} />
            </div>
            <p>{title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
