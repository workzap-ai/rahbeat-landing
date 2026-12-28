/** Drifting clouds and, now and then, a few birds. */
export function Sky({ birds }: { birds?: boolean }) {
  return (
    <div className="weather" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} className={`cloud c-${i}`} viewBox="0 0 160 70">
          <path d="M30 66a26 26 0 0 1-2-52 34 34 0 0 1 62-6 28 28 0 0 1 42 22 19 19 0 0 1-2 36z" />
        </svg>
      ))}
      {birds && (
        <svg className="birds" viewBox="0 0 120 50">
          {[[10, 22], [46, 8], [78, 28]].map(([x, y], i) => <path key={i} style={{ animationDelay: `${i * 0.13}s` }} d={`M${x} ${y}q8-10 16 0q8-10 16 0`} />)}
        </svg>
      )}
    </div>
  );
}
