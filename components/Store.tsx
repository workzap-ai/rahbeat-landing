"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Bike, KEEPER, Person, ShelfArt } from "./Art";

// The shop on the right of the road, opened up so the visit can be followed inside it. It plays while its stop is on.
export type Act = "arrive" | "photo" | "ai" | "order" | "cheque" | "saved" | "leave";

const FLOOR = 700;
const MARKS: [string, string, number, number, number, number][] = [
  // kind, label, x, y, width, height on the shelf drawing
  ["ok", "Brand names read", 26, 34, 222, 126],
  ["ok", "Price tag seen", 318, 146, 82, 32],
  ["fix", "Empty space", 254, 334, 220, 124],
  ["fix", "No price tag", 28, 602, 220, 30],
  ["fix", "Not clean: spill", 252, 512, 224, 108],
];
const SIT = { "thigh-f": -72, "shin-f": 66, "thigh-b": -66, "shin-b": 60, "arm-f": -52, "fore-f": -26, "arm-b": -46, "fore-b": -24 };
const STAND = { "thigh-f": 0, "shin-f": 0, "thigh-b": 0, "shin-b": 0, "arm-f": 0, "fore-f": -6, "arm-b": 0, "fore-b": -6 };

type Q = (s: string) => SVGElement[];
const joint = (who: Element, name: string) => who.querySelector(`.${name}`)!;

/** Turns each named joint of a person to an angle. */
function pose(who: Element, angles: Record<string, number>) {
  for (const [k, v] of Object.entries(angles)) gsap.set(joint(who, k), { rotation: v, svgOrigin: "0 0" });
}

/** A walk from one place to another. The legs are worked out from the distance covered, so the feet do not slide. */
function walk(who: Element, from: [number, number], to: [number, number], seconds: number, size: [number, number] = [1, 1]) {
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const face = to[0] >= from[0] ? 1 : -1;
  const s = { t: 0 };
  return gsap.to(s, {
    t: 1,
    duration: seconds,
    ease: "none",
    immediateRender: false,
    onUpdate() {
      const scale = size[0] + (size[1] - size[0]) * s.t;
      const p = ((dist * s.t) / (300 * scale)) * Math.PI * 2, sin = Math.sin(p), cos = Math.cos(p);
      gsap.set(who, { x: from[0] + (to[0] - from[0]) * s.t, y: from[1] + (to[1] - from[1]) * s.t - Math.abs(cos) * 7, scaleX: face * scale, scaleY: scale });
      if (s.t >= 1) return pose(who, STAND);
      pose(who, {
        "thigh-f": -25 * sin, "shin-f": 6 + 48 * Math.max(0, cos),
        "thigh-b": 25 * sin, "shin-b": 6 + 48 * Math.max(0, -cos),
        "arm-f": 24 * sin, "fore-f": -14 - 8 * Math.max(0, -sin),
        "arm-b": -24 * sin, "fore-b": -14 - 8 * Math.max(0, sin),
      });
    },
  });
}

/** Moves joints smoothly to new angles. */
function turn(who: Element, angles: Record<string, number>, seconds = 0.5) {
  const tl = gsap.timeline();
  for (const [k, v] of Object.entries(angles)) tl.to(joint(who, k), { rotation: v, svgOrigin: "0 0", duration: seconds, ease: "power2.inOut" }, 0);
  return tl;
}

function play(act: Act, q: Q) {
  const tl = gsap.timeline();
  const rep = q(".rep")[0], keeper = q(".keeper")[0], rider = q(".rider")[0];
  const door = { transformOrigin: "0% 50%" }, centre = { transformOrigin: "50% 50%" };

  if (act === "arrive") {
    pose(rider, SIT);
    pose(rep, STAND);
    gsap.set(rep, { x: 250, y: FLOOR, scale: 1.15, opacity: 0 });
    gsap.set(q(".inside"), { opacity: 0 });
    tl.from(q(".bike"), { x: -520, duration: 1.7, ease: "power2.out" })
      .from(q(".bike .spoke"), { rotation: -900, svgOrigin: "0 0", duration: 1.7, ease: "power2.out" }, 0)
      // gets off: the rider on the seat becomes the person standing beside it
      .to(rider, { opacity: 0, duration: 0.25 }, "+=0.2")
      .to(rep, { opacity: 1, duration: 0.25 }, "<")
      .add(walk(rep, [250, FLOOR], [650, FLOOR - 30], 2.3, [1.15, 1.04]), "+=0.2")
      .to(q(".door-leaf"), { scaleX: 0.08, ...door, duration: 0.45, ease: "power2.inOut" }, "-=0.45")
      .add(walk(rep, [650, FLOOR - 30], [695, FLOOR - 42], 0.7, [1.04, 0.98]))
      .to(q(".inside"), { opacity: 1, duration: 0.6 })
      .add(walk(rep, [90, FLOOR], [460, FLOOR], 1.8, [1.15, 1.15]), "<0.2");
  }
  if (act === "leave") {
    gsap.set(q(".door-leaf"), { scaleX: 0.08, ...door });
    pose(rider, SIT);
    gsap.set(rider, { opacity: 0 });
    pose(rep, STAND);
    gsap.set(rep, { x: 695, y: FLOOR - 42, scaleX: -0.98, scaleY: 0.98 });
    tl.add(walk(rep, [695, FLOOR - 42], [650, FLOOR - 30], 0.6, [0.98, 1.04]), 0.3)
      .add(walk(rep, [650, FLOOR - 30], [285, FLOOR], 2.1, [1.04, 1.15]))
      .to(q(".door-leaf"), { scaleX: 1, duration: 0.5 }, "<0.4")
      .to(rep, { opacity: 0, duration: 0.25 }, ">1.4")
      .to(rider, { opacity: 1, duration: 0.25 }, "<")
      .to(q(".bike"), { x: 1000, duration: 1.8, ease: "power2.in" }, "+=0.35")
      .to(q(".bike .spoke"), { rotation: 1080, svgOrigin: "0 0", duration: 1.8, ease: "power2.in" }, "<");
  }
  if (act === "photo") {
    pose(rep, STAND);
    gsap.set(rep, { x: -90, y: FLOOR, scale: 1.2 });
    gsap.set(q(".finder"), { opacity: 0 });
    tl.add(walk(rep, [-90, FLOOR], [140, FLOOR], 1.6, [1.2, 1.2]))
      .add(turn(rep, { "arm-f": -72, "fore-f": -58, "arm-b": -55, "fore-b": -72 }, 0.6))
      .fromTo(q(".finder"), { opacity: 0, scale: 1.15, ...centre }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" })
      .to(q(".flash"), { opacity: 0.95, duration: 0.08 }, "+=0.35")
      .to(q(".flash"), { opacity: 0, duration: 0.45 })
      .add(turn(rep, { "arm-f": -18, "fore-f": -96, "arm-b": 0, "fore-b": -8 }, 0.6));
  }
  if (act === "ai") {
    tl.fromTo(q(".beam"), { y: 0, opacity: 1 }, { y: 630, duration: 1.1, ease: "sine.inOut", repeat: 3, yoyo: true })
      .to(q(".beam"), { opacity: 0, duration: 0.2 });
    q(".mark").forEach((m, i) => tl.from(m, { opacity: 0, scale: 1.2, ...centre, duration: 0.4, ease: "back.out(2)" }, 0.9 + i * 0.75));
  }
  if (act === "order" || act === "cheque" || act === "saved") {
    pose(rep, STAND);
    pose(keeper, STAND);
    gsap.set(rep, { x: 405, y: FLOOR, scale: 1.25 });
    gsap.set(keeper, { x: 720, y: FLOOR, scaleX: -1.25, scaleY: 1.25 });
    gsap.to([rep, keeper].map((w) => joint(w, "body")), { y: -4, duration: 1.3, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.5 });
    gsap.to([rep, keeper].map((w) => joint(w, "head")), { rotation: 3, svgOrigin: "0 -330", duration: 1.7, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.8 });
  }
  if (act === "order") {
    pose(rep, { "arm-f": -22, "fore-f": -88 });
    tl.add(turn(keeper, { "arm-f": -62, "fore-f": -28 }, 0.6), 0.2)
      .to(joint(rep, "fore-f"), { rotation: -100, svgOrigin: "0 0", duration: 0.16, repeat: 15, yoyo: true }, 0.8);
    q(".parcel").forEach((p, i) => tl.fromTo(p, { x: 690, y: 300, opacity: 0, scale: 0.4 }, { x: 650 - i * 20, y: 215, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, 0.8 + i * 0.7)
      .to(p, { x: 480, y: 340, opacity: 0, scale: 0.3, duration: 0.6, ease: "power2.in" }, 1.7 + i * 0.7));
    tl.add(turn(keeper, { "arm-f": 0, "fore-f": -6 }, 0.6), 3.4);
  }
  if (act === "cheque") {
    gsap.set(rep.querySelector(".cheque"), { opacity: 0 });
    tl.add(turn(keeper, { "arm-f": -76, "fore-f": -10 }, 1), 0.3)
      .add(turn(rep, { "arm-f": -74, "fore-f": -14 }, 0.8), 1)
      .set(keeper.querySelector(".cheque"), { opacity: 0 }, 2.1)
      .set(rep.querySelector(".cheque"), { opacity: 1 }, 2.1)
      .fromTo(q(".glint"), { opacity: 1, scale: 0.3, ...centre }, { opacity: 0, scale: 1.8, duration: 0.8 }, 2.1)
      .add(turn(keeper, { "arm-f": 0, "fore-f": -6 }, 0.8), 2.4)
      .add(turn(rep, { "arm-f": -20, "fore-f": -95 }, 0.8), 2.6);
  }
  if (act === "saved") {
    gsap.set([rep, keeper].map((w) => w.querySelector(".cheque")), { opacity: 0 });
    gsap.set(q(".finder, .tick"), { opacity: 0 });
    tl.add(turn(rep, { "arm-f": -66, "fore-f": -44, "arm-b": -40, "fore-b": -60 }, 0.8), 0.2)
      .fromTo(q(".slip"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5)
      .fromTo(q(".finder"), { opacity: 0, scale: 1.3, ...centre }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, 1.1)
      .to(q(".flash"), { opacity: 0.9, duration: 0.08 }, 2)
      .to(q(".flash"), { opacity: 0, duration: 0.4 })
      .fromTo(q(".tick"), { opacity: 0, scale: 0, ...centre }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2.4)" }, 3);
  }
}

/** The front of the shop on the street, with a door that opens. */
const Front = () => (
  <g>
    <rect width="1000" height="760" fill="#fff" />
    {[60, 790].map((x) => (
      <g key={x} transform={`translate(${x} 250)`}>
        <rect width="150" height="280" rx="14" fill="#e4eefb" stroke="#2e4a7d" strokeWidth="12" />
        <path d="M0 140h150M0 250h150" stroke="#2e4a7d" strokeWidth="8" />
        {[70, 104, 58].map((h, i) => <rect key={i} x={20 + i * 42} y={140 - h} width="30" height={h} rx="6" fill={i === 1 ? "#1d4ed8" : "#86a9e0"} />)}
        {[52, 64, 80].map((h, i) => <rect key={i} x={20 + i * 42} y={250 - h} width="30" height={h} rx="6" fill={i === 2 ? "#ffd98a" : "#86a9e0"} />)}
      </g>
    ))}
    <rect x="590" y="180" width="190" height="482" rx="10" fill="#2e4a7d" />
    <rect x="602" y="192" width="166" height="470" fill="#c9dcf8" />
    <g className="door-leaf"><rect x="602" y="192" width="166" height="470" fill="#1d4ed8" /><rect x="624" y="220" width="122" height="220" rx="10" fill="#bbd4f6" /><circle cx="742" cy="480" r="11" fill="#ffd98a" /></g>
    <rect y="662" width="1000" height="98" fill="#c9d9f3" />
  </g>
);

/** Inside the shop: shelves, a lamp and the floor. */
const Room = () => (
  <g>
    <rect x="-600" y="-600" width="2200" height="1360" fill="#eef4fe" />
    <g transform="translate(40 250) scale(.6)" opacity=".55"><ShelfArt /></g>
    <g transform="translate(528 250) scale(.6)" opacity=".55"><ShelfArt /></g>
    <path d="M500 0v120" stroke="#2e4a7d" strokeWidth="6" /><circle cx="500" cy="166" r="16" fill="#ffd98a" /><path d="M450 164q0-48 50-48t50 48z" fill="#1d4ed8" />
    <rect x="-600" y="640" width="2200" height="720" fill="#c9d9f3" />
  </g>
);

const Counter = () => (
  <g>
    <rect x="500" y="500" width="330" height="24" rx="10" fill="#1b2a4a" />
    <rect x="516" y="524" width="298" height="236" fill="#2e4a7d" />
    <rect x="544" y="556" width="242" height="140" rx="14" fill="none" stroke="#86a9e0" strokeWidth="6" />
  </g>
);

export function Store({ act, sign }: { act: Act; sign: string }) {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => play(act, gsap.utils.selector(svg) as unknown as Q), svg);
    return () => ctx.revert();
  }, [act]);

  const counter = act === "order" || act === "cheque" || act === "saved";
  return (
    <div className="store" aria-hidden="true">
      <b className="store-sign">{sign}</b>
      <span className="store-awning" />
      <div className="store-body">
        <svg ref={svg} viewBox={counter ? "270 170 560 590" : act === "ai" ? "120 40 760 720" : "0 0 1000 760"} preserveAspectRatio={counter || act === "ai" ? "xMidYMax meet" : "xMidYMax slice"}>
          {(act === "arrive" || act === "leave") && (
            <>
              <Front />
              <g transform={`translate(215 ${FLOOR + 22}) scale(1.15)`}>
                <g className="bike"><Bike><g transform="translate(-28 68)"><Person className="rider" helmet /></g></Bike></g>
              </g>
              {act === "arrive" && <g className="inside"><Room /></g>}
              <Person className="rep" phone />
            </>
          )}
          {act === "photo" && (
            <>
              <rect width="1000" height="760" fill="#eef4fe" />
              <rect y="660" width="1000" height="100" fill="#c9d9f3" />
              <g transform="translate(270 40)"><ShelfArt /></g>
              <Person className="rep" phone />
              <path className="finder" d="M250 120V26h94M916 26h94v94M1010 590v94h-94M344 684h-94v-94" transform="translate(0 0)" fill="none" stroke="#1d4ed8" strokeWidth="14" strokeLinecap="round" />
              <rect className="flash" width="1000" height="760" fill="#fff" opacity="0" />
            </>
          )}
          {act === "ai" && (
            <>
              <rect x="-600" y="-600" width="2200" height="1960" fill="#eef4fe" />
              <g transform="translate(140 70)">
                <ShelfArt />
                {MARKS.map(([kind, label, x, y, w, h], i) => {
                  const color = kind === "ok" ? "#178a5b" : "#e08a00", top = i % 2 === 0 ? y - 34 : y + h - 4;
                  return (
                    <g key={label} className="mark">
                      <rect x={x} y={y} width={w} height={h} rx="12" fill={color} fillOpacity=".12" stroke={color} strokeWidth="7" strokeDasharray={kind === "ok" ? "0" : "18 10"} />
                      <rect x={x} y={top} width={label.length * 13 + 30} height="38" rx="19" fill="#0c1b33" />
                      <text x={x + 15} y={top + 27} fontSize="24" fontWeight="600" fill="#fff">{label}</text>
                    </g>
                  );
                })}
                <g className="beam"><rect width="720" height="10" fill="#1d4ed8" /><rect y="-40" width="720" height="40" fill="#1d4ed8" opacity=".18" /></g>
              </g>
            </>
          )}
          {counter && (
            <>
              <Room />
              <Person className="keeper" look={KEEPER} cheque={act !== "order"} />
              <Counter />
              <Person className="rep" phone={act !== "cheque"} cheque={act !== "order"} />
              {act === "order" && ["12 cartons", "6 jars", "4 packs"].map((t) => (
                <g key={t} className="parcel" opacity="0"><rect x="-100" y="-32" width="200" height="64" rx="32" fill="#1d4ed8" /><text textAnchor="middle" y="10" fontSize="30" fontWeight="600" fill="#fff">+ {t}</text></g>
              ))}
              {act === "cheque" && <circle className="glint" cx="562" cy="345" r="70" fill="none" stroke="#ffd98a" strokeWidth="12" opacity="0" />}
              {act === "saved" && (
                <>
                  <g transform="translate(455 430)"><g className="slip"><rect width="230" height="104" rx="10" fill="#f2fbf6" stroke="#178a5b" strokeWidth="6" /><text x="18" y="32" fontSize="19" fontWeight="700" fill="#0c1b33">SAMPLE BANK</text><path d="M18 54h130M18 76h100" stroke="#7aa892" strokeWidth="6" /><text x="212" y="86" textAnchor="end" fontSize="26" fontWeight="700" fill="#0c1b33">12,500</text></g></g>
                  <path className="finder" d="M441 460v-40h44M655 420h44v40M699 504v40h-44M485 544h-44v-40" fill="none" stroke="#1d4ed8" strokeWidth="10" strokeLinecap="round" />
                  <rect className="flash" width="1000" height="760" fill="#fff" opacity="0" />
                  <g transform="translate(570 300)"><g className="tick"><circle r="46" fill="#178a5b" /><path d="M-20 2l14 15 27-30" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></g></g>
                </>
              )}
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

/** The motorcycle on the road, beside the truck. */
export const RoadBike = () => (
  <svg viewBox="-190 -350 340 360">
    <Bike><g transform="translate(-28 68)"><Person helmet /></g></Bike>
  </svg>
);
