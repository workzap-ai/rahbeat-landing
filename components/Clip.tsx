"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

export const CLIPS = ["done", "paid", "ended", "sent-or", "paid-or"];

/** One of the app's own animated screens. It starts from the beginning when it comes into view; tap it for its sound. */
export function Clip({ name, alt, className }: { name: string; alt: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
        v.muted = true;
        setSound(false);
      }
    }, { threshold: 0.6 });
    watch.observe(v);
    return () => watch.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current!;
    v.muted = sound;
    if (!sound) v.currentTime = 0;
    v.play().catch(() => {});
    setSound(!sound);
  };

  return (
    <button type="button" className={`screen-img clip ${name}${className ? ` ${className}` : ""}`} onClick={toggle} aria-pressed={sound} aria-label={`${alt}. Turn the sound ${sound ? "off" : "on"}`}>
      <video ref={ref} src={asset(`/clips/${name}.mp4`)} poster={asset(`/clips/${name}.webp`)} muted loop playsInline preload="metadata" />
    </button>
  );
}
