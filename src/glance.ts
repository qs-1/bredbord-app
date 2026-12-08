// What a circuit's card showed, handed to the circuit page it opens, so the page shows its picture and
// name at once while it reads the rest (from the phone, or online for someone's shared circuit).

export interface Glance {
  title: string;
  picture: string | null;
}

let last: { glance: Glance; at: number } | null = null;

export function setGlance(glance: Glance): void {
  last = { glance, at: Date.now() };
}

/**
 * The glance left by the card just tapped. It's only good for a moment, so a page opened any other way
 * (a link, "Remixed from") starts without one. Not cleared on reading: React may set a page up twice.
 */
export function takeGlance(): Glance | null {
  return last && Date.now() - last.at < 1000 ? last.glance : null;
}
