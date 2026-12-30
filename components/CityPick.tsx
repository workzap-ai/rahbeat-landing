"use client";

import { useEffect, useRef, useState } from "react";
import { CITIES } from "@/lib/cities";

/** Every city in one list, with a search box. Typing a name that is not listed is accepted too. */
export function CityPick() {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const typed = value.trim().toLowerCase();
  // a city already chosen shows the whole list again, not only itself
  const found = CITIES.includes(value) ? CITIES : CITIES.filter((c) => c.toLowerCase().includes(typed));

  useEffect(() => { list.current?.children[active]?.scrollIntoView({ block: "nearest" }); }, [active]);

  function choose(city: string) { setValue(city); setOpen(false); }

  function keys(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); setOpen(true);
      setActive((a) => Math.max(0, Math.min(found.length - 1, a + (e.key === "ArrowDown" ? 1 : -1))));
    } else if (e.key === "Enter" && open && found[active]) { e.preventDefault(); choose(found[active]); }
    else if (e.key === "Escape") setOpen(false);
  }

  return (
    <div className="city-pick">
      <label htmlFor="city">City</label>
      <div className="city-box">
        <input
          id="city" name="city" required maxLength={60} autoComplete="off" placeholder="Search your city" value={value}
          role="combobox" aria-expanded={open} aria-controls="city-list" aria-autocomplete="list"
          aria-activedescendant={open && found[active] ? `city-${active}` : undefined}
          onChange={(e) => { setValue(e.target.value); setOpen(true); setActive(0); }}
          onFocus={(e) => { setOpen(true); e.target.select(); }} onClick={() => setOpen(true)}
          onBlur={() => setOpen(false)} onKeyDown={keys}
        />
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" /></svg>
      </div>
      {open && (
        <ul id="city-list" role="listbox" ref={list} data-lenis-prevent onPointerDown={(e) => e.preventDefault()}>
          {found.map((c, i) => <li key={c} id={`city-${i}`} role="option" aria-selected={i === active} onClick={() => choose(c)}>{c}</li>)}
          {!found.length && <li className="none">Not in the list. It will be sent as you typed it.</li>}
        </ul>
      )}
    </div>
  );
}
