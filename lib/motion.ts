import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

/** Runs GSAP code inside one element and undoes all of it when the element goes away. */
export function useMotion(scope: RefObject<Element | null>, run: () => void | (() => void)) {
  useLayoutEffect(() => {
    const ctx = gsap.context(run, scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export { gsap, ScrollTrigger, SplitText };
