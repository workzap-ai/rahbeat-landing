"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, Draggable);

/** The app's slide-to-confirm: drag the knob to the end, or press it. */
export function Slide({ label, doneLabel, done, onDone }: { label: string; doneLabel: string; done: boolean; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const fire = useRef(onDone);
  fire.current = onDone;

  useGSAP(
    () => {
      const knob = root.current!.querySelector<HTMLButtonElement>(".knob")!;
      const end = () => root.current!.clientWidth - knob.offsetWidth - 8;
      if (done) {
        gsap.to(knob, { x: end(), duration: 0.35, ease: "power3.out" });
        return;
      }
      gsap.set(knob, { x: 0 });
      Draggable.create(knob, {
        type: "x",
        bounds: root.current,
        onDragEnd() {
          if (this.x > end() * 0.7) fire.current();
          else gsap.to(knob, { x: 0, duration: 0.5, ease: "elastic.out(1, .6)" });
        },
      });
    },
    { dependencies: [done], scope: root, revertOnUpdate: false },
  );

  return (
    <div className={done ? "slide done" : "slide"} ref={root}>
      <button type="button" className="knob" onClick={() => fire.current()} disabled={done} aria-label={label}>{done ? "✓" : "→"}</button>
      <span aria-live="polite">{done ? doneLabel : label}</span>
    </div>
  );
}
