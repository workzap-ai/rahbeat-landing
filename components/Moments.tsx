import { Clip } from "./Clip";
import { Device } from "./Device";

const MOMENTS = [
  ["done", "Visit done", "The truck drives on to the next shop"],
  ["sent-or", "Order sent", "The order flies to the office"],
  ["paid-or", "Payment saved", "The money goes into the bag"],
  ["ended", "Day ended", "Each visit becomes a star"],
];

/** The animated screens of the app, played as they are. */
export function Moments() {
  return (
    <section className="moments" aria-labelledby="mo-h">
      <div className="head">
        <span className="tag">Sample names</span>
        <h2 id="mo-h">Every finished job gets its moment</h2>
        <p>In Soft sky and Orange. Tap a phone to hear its tune</p>
      </div>
      <ul>
        {MOMENTS.map(([id, title, text]) => (
          <li key={id}>
            <Device os="droid"><Clip name={id} alt={`${title}: ${text}`} /></Device>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
