"use client";

import { FootLinks } from "./FootLinks";
import { useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";
import { DemoForm } from "./DemoForm";
import { SupportForm } from "./SupportForm";
import { Workzap } from "./Logo";
import { Skyline } from "./Hero";

/** The day is over: the sky goes dark, windows light up, and the form waits. */
export function Night() {
  const root = useRef<HTMLDivElement>(null);

  useMotion(root, () => {
    gsap.from(".moon", { y: 260, rotation: -90, autoAlpha: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: 0.8 } });
    gsap.from(".stars i", { scale: 0, ease: "back.out(3)", duration: 0.6, stagger: { each: 0.02, from: "random" }, scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.utils.toArray<HTMLFormElement>(".form").forEach((form) => {
      gsap.from(form.children, { y: 50, autoAlpha: 0, rotationX: -40, transformPerspective: 700, duration: 0.7, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: form, start: "top 85%" } });
    });
    gsap.from(".night-town", { yPercent: 60, ease: "none", scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
  });

  return (
    <div className="night" ref={root}>
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 70 }, (_, i) => <i key={i} style={{ left: `${(i * 61.8) % 100}%`, top: `${(i * 37.7) % 78}%`, animationDelay: `${(i % 11) * 0.27}s`, width: 2 + (i % 3), height: 2 + (i % 3) }} />)}
      </div>
      <div className="moon" aria-hidden="true" />
      <span className="shooting" aria-hidden="true" />

      <section className="ask" id="demo" aria-labelledby="ask-h">
        <div>
          <p className="clocked">18:00, day ended</p>
          <h2 id="ask-h">Tell us how your team works</h2>
          <p>Salespeople, visit staff or both: ask for a demo. English and Urdu.</p>
        </div>
        <DemoForm />
      </section>

      <section className="ask support" id="support" aria-labelledby="support-h">
        <div>
          <h2 id="support-h">Need help?</h2>
          <p>Write to Rehbar support on WhatsApp. It takes one minute.</p>
        </div>
        <SupportForm />
      </section>

      <Skyline className="night-town" seed={7} />
      <footer>
        <a href="https://workzap.ai" aria-label="Workzap website"><Workzap /></a>
        <a href="#demo">Ask for a demo</a>
        <FootLinks home={false} />
        <p>Rehbar is a Workzap product and is still being built. It is not on any app store yet, and there is no iPhone app. Screens are the app’s own, shown with sample data. Travel comes from the Android test build, with maps by Google. Every name and figure on this page is invented.</p>
      </footer>
    </div>
  );
}
