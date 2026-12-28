"use client";

import { useEffect, useState } from "react";

/**
 * Animation follows the device's "reduce motion" setting until the visitor asks for it here.
 * The choice is kept on <html data-motion="on">, which the stylesheet reads.
 */
export function useMotion() {
  const [state, setState] = useState({ moving: false, reduced: false });

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let chosen = false;
    try { chosen = localStorage.getItem("motion") === "on"; } catch {}
    if (chosen) document.documentElement.dataset.motion = "on";
    setState({ reduced, moving: !reduced || chosen });
  }, []);

  function set(on: boolean) {
    if (on) document.documentElement.dataset.motion = "on";
    else delete document.documentElement.dataset.motion;
    try { localStorage.setItem("motion", on ? "on" : "off"); } catch {}
    setState((s) => ({ ...s, moving: on || !s.reduced }));
  }

  return { ...state, set };
}
