"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Device } from "./Device";
import { gsap, useMotion } from "@/lib/motion";

// Recordings of the app's own splash and welcome pages, taken from the running app.
const STEPS = [
  { clip: "open", title: "The app opens", text: "The sun comes up over the city and becomes the pin." },
  { clip: "day1", title: "Your day starts here", text: "Start your day with one button. Your location is shared only while you are on duty." },
  { clip: "day_go", title: "Travel to each shop", text: "See today’s shops on the map and go to the next one. The app tells you when you have arrived." },
  { clip: "day2", title: "Everything for a shop visit", text: "Check in when you arrive. Take the order and the payment, then check out." },
  { clip: "day_ai", title: "AI checks your shop photos", text: "Take a photo of the shelf. AI gives a score and shows what to fix. You always check it yourself." },
  { clip: "day3", title: "No internet? Keep working", text: "Your work is saved on this phone. It goes to the office by itself when the internet is back." },
];

/** Splash, then the five welcome pages, turned by scrolling. */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const [at, setAt] = useState(0);
  const [near, setNear] = useState(false);

  // only the shown step plays, from its beginning
  useEffect(() => {
    films.current.forEach((v, i) => {
      if (!v) return;
      if (near && i === at) { v.currentTime = 0; void v.play().catch(() => {}); } else v.pause();
    });
  }, [at, near]);

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { threshold: 0.2 });
    if (root.current) watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  useMotion(root, () => {
    gsap.to({}, {
      scrollTrigger: {
        trigger: root.current, start: "top top", end: () => `+=${window.innerHeight * 4.5}`, pin: true, invalidateOnRefresh: true,
        onUpdate: (s) => setAt(Math.min(STEPS.length - 1, Math.floor(s.progress * STEPS.length))),
      },
    });
  });

  return (
    <section className="op" ref={root} aria-labelledby="op-h">
      <div className="op-words">
        <span className="tag">For salespeople and visit staff</span>
        <h2 id="op-h">The app your field person carries all day</h2>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title} className={i === at ? "on" : i < at ? "past" : ""}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="op-phone">
        <Device os="droid">
          <div className="welcome" role="img" aria-label={`${STEPS[at].title}. ${STEPS[at].text}`}>
            {STEPS.map((s, i) => (
              <video
                key={s.clip} ref={(v) => { films.current[i] = v; }} className={i === at ? "on" : ""}
                src={asset(`/welcome/${s.clip}.mp4`)} poster={asset(`/welcome/${s.clip}.webp`)}
                muted playsInline loop={i > 0} preload={Math.abs(i - at) < 2 ? "auto" : "none"}
              />
            ))}
          </div>
        </Device>
      </div>
    </section>
  );
}
