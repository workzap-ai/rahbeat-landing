"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { asset } from "@/lib/asset";

/**
 * The salesperson on foot for the length of a visit: down from the truck's cab, then walking in one place while
 * the road and the street pass by, booking on the phone as he goes. Seventeen drawings: sixteen of one step and
 * one standing.
 */
export function Walker({ step }: { step: number }) {
  const man = useRef<HTMLDivElement>(null);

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
    <div ref={man} className="walker" aria-hidden="true" style={{ backgroundImage: `url(${asset("/story/walk.webp")})` }}>
      <i className="ping" key={step} />
    </div>
  );
}
