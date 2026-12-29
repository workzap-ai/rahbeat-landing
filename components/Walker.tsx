"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { asset } from "@/lib/asset";

/**
 * The salesperson on foot for the length of a visit: down from the truck's cab, then walking along the road
 * until the visit is over, a little further at every step, booking on the phone as he goes. "far" runs from 0 to 1. Seventeen drawings: sixteen of one step and one standing.
 */
export function Walker({ far }: { far: number }) {
  const man = useRef<HTMLDivElement>(null);
  // he faces the way he is going, also when the page is scrolled back up
  const [way, setWay] = useState({ far, back: false });
  if (way.far !== far) setWay({ far, back: far < way.far });

  useEffect(() => {
    const el = man.current!;
    const truck = el.closest(".road-sec")!.querySelector(".truck")!.getBoundingClientRect();
    const me = el.getBoundingClientRect();
    const ctx = gsap.context(() => {
      gsap.fromTo(el,
        { opacity: 0, x: truck.right - truck.width * 0.18 - (me.left + me.width / 2), y: -truck.height * 0.34 },
        { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power2.in", clearProps: "transform,opacity" });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={man} className={`walker${way.back ? " back" : ""}`} aria-hidden="true" style={{ backgroundImage: `url(${asset("/story/walk.webp")})`, "--far": far } as React.CSSProperties}>
      <i className="ping" key={far} />
    </div>
  );
}
