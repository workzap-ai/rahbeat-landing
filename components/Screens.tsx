"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";

// Pictures of our designs, all with invented data. None of this is a released product.
const FIELD = [
  ["start", "Start the day", "Start your day screen with location checks"],
  ["home", "See the next stop", "Home screen with two of five visits done"],
  ["travel", "Follow the route", "Route map with the next stop"],
  ["visit", "Do the job", "Visit screen with photo, order, payment and report"],
  ["order", "Take an order", "New order screen with quantities"],
  ["payment", "Record money", "Payment screen with the amount and receipt number"],
  ["endday", "Close the day", "End of day summary"],
];
const OWNER = [
  ["today", "Today at a glance", "Owner home screen with visits done, orders and money collected"],
  ["map", "Where the team is", "Map with each person and their route"],
  ["person", "Replay a day", "One person’s route with stops and times"],
  ["ok", "Approve from anywhere", "Orders and visits waiting for approval"],
];

/** An endless row that glides by itself. It stops on hover, on focus and with the Pause button. */
function Strip({ kind, shots, width, height, label, reverse }: { kind: string; shots: string[][]; width: number; height: number; label: string; reverse?: boolean }) {
  const [paused, setPaused] = useState(false);
  // each half has to be wider than a desktop screen, so short sets are repeated
  const half = shots.length < 6 ? [...shots, ...shots] : shots;
  return (
    <div className={`marquee${paused ? " paused" : ""}${reverse ? " reverse" : ""}`}>
      <ul aria-label={label}>
        {[...half, ...half].map(([id, title, alt], i) => (
          <li key={i} className={i >= shots.length ? "copy" : ""} aria-hidden={i >= shots.length}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/shots/${kind}-${id}.webp`)} width={width} height={height} alt={i < shots.length ? alt : ""} loading="lazy" />
            <p>{title}</p>
          </li>
        ))}
      </ul>
      <button type="button" className="pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
    </div>
  );
}

const Tag = () => <span className="tag">Design preview</span>;

export function Screens() {
  return (
    <>
      <section className="shots" aria-labelledby="field-h">
        <div className="head"><Tag /><h2 id="field-h">The app in the field.</h2><p>For the person doing the visits.</p></div>
        <Strip kind="rep" shots={FIELD} width={370} height={772} label="Field app screens" />
      </section>
      <section className="shots" aria-labelledby="owner-h">
        <div className="head"><Tag /><h2 id="owner-h">A separate app for the owner.</h2><p>For owners and managers: the team, the map and what is waiting.</p></div>
        <Strip reverse kind="own" shots={OWNER} width={585} height={1266} label="Owner app screens" />
      </section>
      <section className="shots" aria-labelledby="web-h">
        <div className="head"><Tag /><h2 id="web-h">Live tracking on the web.</h2><p>The owner’s website shows the whole team on one map.</p></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="web" src={asset("/shots/web-live.webp")} width={1420} height={1030} alt="Owner website overview with a live map, a card for each person and the day’s visits, orders and payments" loading="lazy" />
      </section>
    </>
  );
}
