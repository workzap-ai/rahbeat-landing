/** The Workzap logo, drawn as on workzap.ai. */
export function Workzap() {
  return (
    <span className="wz">
      <span className="wz-tile" aria-hidden="true">W</span>
      <span className="wz-word">Workzap</span>
    </span>
  );
}

export function Rahbeat() {
  return (
    <span className="rb">
      <svg className="rb-mark" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="17" fill="var(--blue)" />
        <path className="rb-road" d="M21 49V30c0-8 6-13 14-13h5" fill="none" stroke="var(--paper)" strokeWidth="8" strokeLinecap="round" />
        <circle className="rb-stop" cx="47" cy="17" r="7" fill="var(--yellow)" />
      </svg>
      <span className="rb-word">
        rahbeat
        <small>by Workzap</small>
      </span>
    </span>
  );
}
