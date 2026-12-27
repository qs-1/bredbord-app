// Where things stand over the desk, worked out apart from the screen that draws them, so it can be tested.

/** One of the buttons beside what's selected (Rotate, Duplicate, Cut, Delete). */
export const RAIL_BUTTON = 46;

/** A phone on its side: hardly any height, and width to spare. An upright one with its keyboard up isn't. */
export const isSideways = (width: number, height: number): boolean => width > height * 1.2;

/** How wide the card is at the right of a phone on its side. Across the bottom, it left nothing of the desk in sight. */
export const CARD_ASIDE = 372;

/** Whether there's room for the desk beside it. */
export const isAside = (width: number, height: number): boolean =>
  isSideways(width, height) && width >= CARD_ASIDE + 240;

/** How tall the card can be, with what stands on it, before the buttons on top of that go off the desk. */
export function roomUnderRail(desk: number, buttons: number, sideways: boolean): number {
  // On its side, they're in a row.
  return desk - 24 - (sideways ? Math.min(1, buttons) : buttons) * RAIL_BUTTON;
}

/**
 * Where the selected part's card stops: shut, part open and fully open, or shut and open when it's all in sight at once.
 * Part open, the buttons on it are in sight whatever is in it: the scope's card, longer than the screen, had pushed
 * Delete off the top.
 */
export function cardStops({
  usual,
  whole,
  least,
  most,
  room,
}: {
  /** What it shows part open if there's room: everything but its pins. */
  usual: number;
  /** Everything in it. */
  whole: number;
  /** Its title and one setting. */
  least: number;
  /** As tall as it can be on this screen. */
  most: number;
  /** What the buttons leave it (roomUnderRail), less what stands between them. */
  room: number;
}): number[] {
  const wanted = Math.min(usual, most);
  const rest = Math.min(wanted, Math.max(least, room));
  const full = Math.min(whole, most);
  // A few pixels more aren't worth a stop, unless there's no other way to see them.
  return full > rest + (rest < wanted ? 0 : 24) ? [0, rest, full] : [0, Math.max(rest, full)];
}

/**
 * The stop the card goes to: `open` for what's selected when nothing else is in its place, or shut, or null to be left.
 * Shutting it lets go of what's selected, so one that's shut isn't shut again: a part that's just been put down, or
 * picked with the parts list up, is selected while the hint or the list is still on its way out, and then this comes up.
 */
export const cardGoes = (showing: boolean, at: number, open: number): number | null =>
  showing ? open : at === 0 ? null : 0;
