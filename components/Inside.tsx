"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { asset } from "@/lib/asset";
import { ShelfArt } from "./Art";

/**
 * Inside the shop, down the aisle, with the camera moving in as the salesperson walks to the shelf. It fills the whole road section
 * while the visit goes on; the app's own screen comes up beside it for each step.
 */
export type Act = "photo";

// one-point view down the aisle: the point everything runs towards, and how far the end wall is
const VX = 800, VY = 380, FAR = 0.34;
const wall = (side: -1 | 1, s: number) => VX + side * 800 * s;
const high = (s: number, h: number) => VY + 640 * s * h;
const COLORS = ["#157a52", "#e8611c", "#2f8fd8", "#f7a600", "#c4161c", "#c67a2b", "#8e2457", "#f5cf12", "#1f57c3", "#5b3192"];

/** One side of the aisle: four boards of goods running away from the camera. */
function Aisle({ side }: { side: -1 | 1 }) {
  const cuts = [1.25, 1.1, 0.96, 0.85, 0.75, 0.66, 0.59, 0.52, 0.47, 0.42, 0.38, FAR];
  const quad = (a: number, b: number, top: number, bottom: number) =>
    `M${wall(side, a)} ${high(a, top)}L${wall(side, b)} ${high(b, top)}L${wall(side, b)} ${high(b, bottom)}L${wall(side, a)} ${high(a, bottom)}Z`;
  return (
    <g>
      <path d={quad(1.25, FAR, -0.75, 1)} fill="#5a3b20" />
      {[-0.42, -0.06, 0.3, 0.66].map((board, row) => (
        <g key={board}>
          {cuts.slice(1).map((b, i) => {
            const a = cuts[i], gap = (a - b) * 0.16, color = COLORS[(i * 3 + row * 7 + (side + 1)) % COLORS.length];
            const top = board - 0.25 + ((i + row) % 3) * 0.035;
            return (
              <g key={b}>
                <path d={quad(a - gap, b + gap, top, board)} fill={color} />
                <path d={quad(a - gap, b + gap, board - 0.14, board - 0.06)} fill="#fffdf6" opacity=".85" />
                <path d={quad(a - gap, a - gap - (a - b) * 0.22, top, board)} fill="#fff" opacity=".25" />
              </g>
            );
          })}
          <path d={quad(1.25, FAR, board, board + 0.055)} fill="#c8955a" />
        </g>
      ))}
    </g>
  );
}

/** The same salesperson who came down from the truck. The feet stand on 0,0 and he is 420 tall. */
function Salesperson() {
  return (
    <g className="person">
      <ellipse cx="0" cy="-2" rx="74" ry="13" fill="#0c1b33" opacity=".18" />
      <svg className="man-box" x="-97" y="-420" width="193" height="420" viewBox="0 0 276 600">
        <image className="man-strip" href={asset("/story/walk.webp")} width={276 * 17} height="600" />
      </svg>
      <image className="man-still" href={asset("/story/shoot.webp")} x="-70" y="-414" width="140" height="414" opacity="0" />
    </g>
  );
}

function play(act: Act, q: (s: string) => Element[]) {
  const tl = gsap.timeline();
  const aim = { svgOrigin: `${VX} ${VY}` };
  if (act === "photo") {
    const [person, strip, steps, shooting] = [".person", ".man-strip", ".man-box", ".man-still"].map((s) => q(s)[0]);
    const trip = { t: 0 };
    let frame = 16;
    gsap.set(strip, { attr: { x: -frame * 276 } });
    gsap.set(person, { svgOrigin: "0 0", x: 300, y: 880, scale: 1.3 });
    tl.fromTo(q(".world"), { scale: 0.9, ...aim }, { scale: 1.02, ...aim, duration: 3.2, ease: "sine.inOut" }, 0)
      .to(person, { x: 660, y: 815, scale: 1.1, duration: 3.2, ease: "none" }, 0)
      .to(trip, {
        t: 1, duration: 3.2, ease: "none",
        onUpdate() {
          frame = trip.t < 0.995 ? Math.floor(trip.t * 2.5 * 16) % 16 : 16;
          gsap.set(strip, { attr: { x: -frame * 276 } });
        },
      }, 0)
      .to(steps, { opacity: 0, duration: 0.25 }, 3.35)
      .to(shooting, { opacity: 1, duration: 0.25 }, 3.35)
      // the app's screen comes up from his phone, and the shop steps back so the shelf is not seen twice
      .to(q(".world"), { opacity: 0.16, duration: 0.9 }, 4.1);
  }
}

export function Inside({ act }: { act: Act }) {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => play(act, gsap.utils.selector(svg)), svg);
    return () => ctx.revert();
  }, [act]);

  return (
    <div className="inside-view" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <g className="world">
          <rect x="-400" y="-300" width="2400" height="1500" fill="#eef4fe" />
          <path d={`M${wall(-1, FAR)} ${high(FAR, 1)}H${wall(1, FAR)}L1900 1160H-300Z`} fill="#c9d9f3" />
          {[0.45, 0.6, 0.82, 1.15].map((s) => <path key={s} d={`M${wall(-1, s)} ${high(s, 1)}H${wall(1, s)}`} stroke="#b4c9ec" strokeWidth={3 + s * 3} />)}
          <rect x={wall(-1, FAR)} y={high(FAR, -0.75)} width={1600 * FAR} height={high(FAR, 1) - high(FAR, -0.75)} fill="#dbe7fb" />
          <g transform={`translate(${VX - 216} ${high(FAR, 1) - 388}) scale(.6)`}><ShelfArt /></g>
          <Aisle side={-1} />
          <Aisle side={1} />
          {[0.42, 0.62, 0.95].map((s) => (
            <g key={s} transform={`translate(${VX} ${high(s, -0.8)}) scale(${s})`}>
              <path d="M0-160V-30" stroke="#2e4a7d" strokeWidth="8" /><path d="M-70 20q0-62 70-62t70 62z" fill="#1d4ed8" /><ellipse cy="22" rx="42" ry="11" fill="#ffd98a" />
            </g>
          ))}
        </g>
        {act === "photo" && <Salesperson />}
      </svg>
    </div>
  );
}
