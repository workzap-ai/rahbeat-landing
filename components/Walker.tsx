"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { asset } from "@/lib/asset";

/**
 * The salesperson on foot, on the road itself: down from the truck, along the road and in at the shop door ("in"),
 * or out of the door and back to the truck ("out"). Seventeen drawings: sixteen of one step and one standing.
 */
export function Walker({ way }: { way: "in" | "out" }) {
  const man = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = man.current!;
    const road = el.closest<HTMLElement>(".road-sec")!;
    const truck = road.querySelector<SVGElement>(".truck")!;
    const door = road.querySelector<SVGElement>(".stop.on .door-leaf")!;
    const trip = { t: 0 };
    let walked = 0, last: [number, number] | null = null;

    // worked out again on every frame, so it stays right while the page is being scrolled
    const place = () => {
      const base = road.getBoundingClientRect(), t = truck.getBoundingClientRect();
      const d = road.querySelector(".stop.on .doorway")!.getBoundingClientRect();
      const height = d.height * 1.04;
      // the three places of the walk: beside the truck's cab, on the road below the door, and the door step
      const cab: [number, number] = [t.right - base.left - t.width * 0.12, t.bottom - base.top - 2];
      const below: [number, number] = [d.left - base.left + d.width / 2 - d.width * 1.2, cab[1]];
      const step: [number, number] = [d.left - base.left + d.width / 2, d.bottom - base.top];
      const seat: [number, number] = [cab[0] - t.width * 0.03, cab[1] - t.height * 0.34];
      const path = way === "in" ? [seat, cab, below, step] : [step, below, cab, seat];
      const long = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
      let left = trip.t * long.reduce((sum, l) => sum + l, 0);
      let leg = 0;
      while (leg < long.length - 1 && left > long[leg]) left -= long[leg++];
      const from = path[leg], to = path[leg + 1], k = long[leg] ? left / long[leg] : 1;
      const at: [number, number] = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
      if (last) walked += Math.hypot(at[0] - last[0], at[1] - last[1]);
      last = at;
      const moving = trip.t > 0 && trip.t < 1;
      const frame = moving ? Math.floor((walked / (height * 0.48)) * 16) % 16 : 16;
      el.style.height = `${height}px`;
      el.style.backgroundPosition = `${(frame / 16) * 100}% 0`;
      gsap.set(el, { x: at[0] - (height * 0.46) / 2, y: at[1] - height, scaleX: to[0] >= from[0] ? 1 : -1 });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onUpdate: place });
      if (way === "in") {
        gsap.set(el, { opacity: 0 });
        tl.fromTo(truck, { x: -window.innerWidth * 0.3 }, { x: 0, duration: 1.4, ease: "power2.out" })
          .to(el, { opacity: 1, duration: 0.3 }, "+=0.15")
          .to(trip, { t: 1, duration: 4.2, ease: "none" }, "+=0.15")
          .to(door, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.45 }, "-=0.5")
          .to(el, { opacity: 0, duration: 0.45 }, "+=0.15")
          .to(door, { scaleX: 1, duration: 0.4 });
      } else {
        gsap.set(el, { opacity: 0 });
        tl.to(door, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.45 }, 0.3)
          .to(el, { opacity: 1, duration: 0.35 })
          .to(trip, { t: 1, duration: 4.2, ease: "none" }, "+=0.1")
          .to(door, { scaleX: 1, duration: 0.4 }, "<0.7")
          .to(el, { opacity: 0, duration: 0.3 }, "+=0")
          .to(truck, { x: window.innerWidth * 1.2, duration: 1.7, ease: "power2.in" }, "+=0.3");
      }
      place();
    });
    return () => ctx.revert();
  }, [way]);

  return <div ref={man} className="walker" aria-hidden="true" style={{ backgroundImage: `url(${asset("/story/walk.webp")})` }} />;
}
