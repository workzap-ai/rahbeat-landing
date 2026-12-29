import { asset } from "@/lib/asset";
import { Shelf } from "./Shelf";

/** Beside the phone at 12:34: he walks up to the rack, holds the phone to it, and the picture goes into the visit. */
export function ShopShoot() {
  return (
    <span className="prop rackshot" aria-hidden="true">
      <span className="sr-man" style={{ backgroundImage: `url(${asset("/story/walk.webp")})` }} />
      <span className="sr-beam" />
      <span className="sr-rack">
        <Shelf />
        <i className="sr-focus" />
        <i className="sr-flash" />
      </span>
      <span className="sr-print"><Shelf /></span>
    </span>
  );
}
