"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useMotion } from "@/lib/motion";
import { Hero } from "./Hero";
import { Rehbar } from "./Logo";
import { Pricing } from "./Pricing";
import { Why } from "./Why";
import { Night } from "./Night";
import { Opening } from "./Opening";
import { Owner } from "./Owner";
import { Road, STOPS } from "./Road";
import { WHATSAPP } from "./DemoForm";

const HELP = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello, I need help with Rehbar.")}`;

const JOBS = ["Check in", "Take a photo", "Take the order", "Record the payment", "Send the report"];

export function Site() {
  const root = useRef<HTMLDivElement>(null);

  useMotion(root, () => {
    // the opening: the mark draws itself, then the curtain goes up
    gsap.timeline()
      .from(".curtain .rb-road", { drawSVG: 0, duration: 0.6, ease: "power2.inOut" })
      .from(".curtain .rb-stop", { scale: 0, transformOrigin: "50% 50%", ease: "back.out(4)", duration: 0.35 })
      .to(".curtain .rb-mark", { scale: 14, autoAlpha: 0, duration: 0.6, ease: "expo.in" }, "+=0.1")
      .to(".curtain", { clipPath: "circle(0% at 50% 50%)", duration: 0.55, ease: "power3.inOut" }, "-=0.25")
      .set(".curtain", { display: "none" });

    // headings rise word by word
    gsap.utils.toArray<HTMLElement>(".head h2, #road-h, #ask-h").forEach((h) => {
      const split = SplitText.create(h, { type: "words", mask: "words", wordsClass: "w" });
      gsap.from(split.words, { yPercent: 120, rotate: 8, duration: 0.8, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: h, start: "top 90%" } });
    });

    // the band of jobs runs faster and tilts while you scroll
    const loop = gsap.to(".ticker ul", { xPercent: -50, repeat: -1, duration: 30, ease: "none" });
    let calm: gsap.core.Tween | undefined;
    ScrollTrigger.create({
      onUpdate: (s) => {
        const v = s.getVelocity();
        calm?.kill();
        loop.timeScale(1 + Math.min(Math.abs(v) / 200, 8));
        calm = gsap.to(loop, { timeScale: 1, duration: 1.2 });
        gsap.to(".ticker", { skewX: gsap.utils.clamp(-12, 12, v / -150), duration: 0.3, overwrite: "auto", onComplete: () => { gsap.to(".ticker", { skewX: 0, duration: 0.6 }); } });
      },
    });

    // the clock in the bar: the whole page is one working day, 08:00 to 18:00
    const clock = root.current!.querySelector<HTMLElement>(".clock b")!;
    ScrollTrigger.create({
      start: 0, end: "max",
      onUpdate: (s) => {
        // 08:00 up to the first stop, then exactly the time of the stop on the road, then on to 18:00
        const ride = ScrollTrigger.getById("ride");
        const y = s.scroll();
        const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;
        // a re-measure scrolls the page to the top for a moment: that is not the time of day
        if (!ride || (ScrollTrigger as unknown as { isRefreshing: unknown }).isRefreshing) return;
        clock.textContent = y < ride.start ? hm(Math.floor(480 + (y / ride.start) * 60))
          : y <= ride.end ? STOPS[Math.round(ride.progress * (STOPS.length - 1))].time
          : hm(Math.floor(1065 + ((y - ride.end) / Math.max(1, s.end - ride.end)) * 15));
        gsap.set(".clock i", { rotation: s.progress * 720 });
        gsap.set(".progress", { scaleX: s.progress });
      },
    });

    // buttons pull towards the pointer
    const pulls = gsap.utils.toArray<HTMLElement>(".btn").map((b) => {
      const move = (e: PointerEvent) => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.3 });
      };
      const rest = () => gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      b.addEventListener("pointermove", move);
      b.addEventListener("pointerleave", rest);
      return () => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", rest); };
    });

    // pictures and fonts change heights, so measure again once they are in
    const again = () => ScrollTrigger.refresh();
    window.addEventListener("load", again);
    document.fonts.ready.then(again);
    return () => { pulls.forEach((off) => off()); window.removeEventListener("load", again); };
  });

  return (
    <div ref={root}>
      <div className="curtain" aria-hidden="true"><Rehbar /></div>
      <a className="skip" href="#demo">Skip to the demo</a>
      <div className="progress" aria-hidden="true" />
      <header className="nav">
        <a href="#top" aria-label="Rehbar by Workzap, top of page"><Rehbar /></a>
        <span className="clock" aria-hidden="true"><i /><b>08:00</b></span>
        <a className="btn" href="#demo">Get a demo</a>
      </header>

      <main id="top">
        <Hero />
        <div className="ticker" aria-hidden="true">
          <ul>{[0, 1, 2, 3].flatMap((n) => JOBS.map((j) => <li key={n + j}>{j}</li>))}</ul>
        </div>
        <Opening />
        <Road />
        <Why />
        <Owner />
        <Pricing />
        <Night />
      </main>

      <div className="help">
        <a className="btn" href={HELP} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" /><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" /></svg>
          Open WhatsApp
        </a>
      </div>
    </div>
  );
}
