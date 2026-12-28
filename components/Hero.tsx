"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { MOVING, STEPS } from "@/lib/steps";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** How each new screen arrives; used in turn so no two changes in a row look alike. */
const ENTER: gsap.TweenVars[] = [
  { clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 },
  { xPercent: 100 },
  { clipPath: "circle(0% at 50% 85%)" },
  { yPercent: 100 },
];

/**
 * One big screen. Giant words stand around it; scrolling pulls them away, the phone takes
 * the middle and every screen of the app plays inside it.
 * Without motion the screen is a swipeable strip of the same screens.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [os, setOs] = useState<"and" | "ios">("and");
  const [move, setMove] = useState(false); // the screens with their own motion, unless the visitor prefers stillness
  useEffect(() => setMove(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        el.classList.add("is-live");
        const shots = gsap.utils.toArray<HTMLElement>(".reel img", el);
        const caps = gsap.utils.toArray<HTMLElement>(".cap", el);
        const last = shots.length - 1;

        const split = SplitText.create(".giant", { type: "words", mask: "words" });
        gsap.timeline({ defaults: { ease: "expo.out" } })
          .from(split.words, { yPercent: 120, duration: 1.1, stagger: 0.08 })
          .from(".rise", { yPercent: 60, rotateX: 35, autoAlpha: 0, duration: 1.3 }, 0.1)
          .from(".hero-foot > *", { y: 30, autoAlpha: 0, duration: 0.8 }, 0.5);

        gsap.set(shots.slice(1), { autoAlpha: 0 });
        gsap.set(caps, { autoAlpha: 0, y: 24 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: el, start: "top top", pin: true, scrub: 0.5, invalidateOnRefresh: true,
            end: () => `+=${(last + 1) * window.innerHeight * 0.55}`,
            // come to rest on a finished screen, never halfway through a change
            snap: {
              snapTo: (v: number) => (v * (last + 1) < 0.5 ? 0 : v >= 0.995 ? 1 : (Math.min(last, Math.floor(v * (last + 1))) + 0.85) / (last + 1)),
              duration: { min: 0.2, max: 0.5 }, delay: 0.15,
            },
          },
        });
        // first stretch: the words leave and the phone straightens
        tl.to(".giant-a", { xPercent: -110, duration: 0.8 }, 0)
          .to(".giant-b", { xPercent: 110, duration: 0.8 }, 0)
          .fromTo(".hero-foot", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 40, duration: 0.3 }, 0)
          .fromTo(".device", { rotateY: -22, rotateX: 8, scale: 0.9 }, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.8 }, 0)
          .to(caps[0], { autoAlpha: 1, y: 0, duration: 0.3 }, 0.6)
          .fromTo(".os", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.6);

        for (let i = 1; i <= last; i++) {
          const at = i;
          tl.to(caps[i - 1], { autoAlpha: 0, y: -24, duration: 0.25 }, at)
            .to(caps[i], { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.3)
            .set(shots[i], { autoAlpha: 1 }, at)
            .fromTo(shots[i], ENTER[i % ENTER.length], {
              clipPath: i % ENTER.length === 2 ? "circle(150% at 50% 85%)" : "inset(0% 0% 0% 0%)",
              xPercent: 0, yPercent: 0, scale: 1, duration: 0.65, immediateRender: false,
            }, at)
            .to(shots[i - 1], { scale: 0.92, duration: 0.65 }, at)
            .to(".device", { rotateY: i % 2 ? 7 : -7, duration: 0.33 }, at)
            .to(".device", { rotateY: 0, duration: 0.33 }, at + 0.33);
        }
        tl.fromTo(".meter i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: last + 1 }, 0).set({}, {}, last + 1);

        return () => {
          split.revert();
          el.classList.remove("is-live");
        };
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <h1 className="sr">Every shop visit, on one road.</h1>
      <p className="giant giant-a" aria-hidden="true">Every shop.</p>
      <div className="rise">
        <div className={`device ${os}`}>
          <div className="reel" tabIndex={0} role="group" aria-label="App screens">
            {STEPS.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.id}
                src={asset(`/screens/${os}-${s.id}${MOVING.has(s.id) && !move ? "-still" : ""}.webp`)}
                width={720}
                height={os === "and" ? 1599 : 1558}
                alt={s.alt}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            ))}
          </div>
        </div>
      </div>
      <p className="giant giant-b" aria-hidden="true">One road.</p>
      <div className="caps" aria-hidden="true">
        {STEPS.map((s) => (
          <div className="cap" key={s.id}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <div className="os" role="group" aria-label="Phone">
        <button type="button" aria-pressed={os === "and"} onClick={() => setOs("and")}>Android</button>
        <button type="button" aria-pressed={os === "ios"} onClick={() => setOs("ios")}>iPhone, coming</button>
      </div>
      <div className="meter" aria-hidden="true"><i /></div>
      <div className="hero-foot">
        <p>Visits, orders and payments for distributors’ sales teams. On Android, coming to iPhone.</p>
        <a className="btn btn-green" href="#try">Try it here</a>
      </div>
    </section>
  );
}
