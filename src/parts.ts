// What a circuit is made of, read from its document: counts by part, the chips in it, and the tags
// worked out from them, using the copy of the desk's parts list in generated/parts.ts.
import { PARTS } from './generated/parts';

/** How many of each part, by its id ('NE555', 'led-red', 'resistor'). */
export type PartCounts = Record<string, number>;

export function partsOf(doc: unknown): PartCounts {
  const out: PartCounts = {};
  const parts = (doc as { parts?: { def?: unknown }[] } | null)?.parts;
  if (!Array.isArray(parts)) return out;
  for (const p of parts) if (typeof p?.def === 'string') out[p.def] = (out[p.def] ?? 0) + 1;
  return out;
}

/** A chip (a DIP part), by the desk's own list. */
export const isChip = (id: string): boolean => PARTS[id]?.kind === 'dip';

/** The chips in it, most used first, for the small line on a card. */
export function chipsOf(parts: PartCounts): string[] {
  const chips = Object.keys(parts).filter((id) => isChip(id) || id === 'nano');
  return chips.sort((a, b) => parts[b] - parts[a]).map((id) => (id === 'nano' ? 'Nano' : id));
}

const RULES: [RegExp, string][] = [
  [/555/, 'Timers'],
  [/^74/, 'Logic'],
  [/^CD40/, 'Logic'],
  [/^(W65C|65C|6502|6522)/, 'CPU'],
  [/^(AT28|28C|62256)/, 'Memory'],
  [/^nano$/, 'Arduino'],
  [/^(lcd|7seg)/, 'Displays'],
  [/^(buzzer|speaker)/, 'Sound'],
];

/** Tags worked out from the parts, used until the user sets their own. */
export function autoTags(parts: PartCounts): string[] {
  const tags = new Set<string>();
  for (const id of Object.keys(parts)) for (const [test, tag] of RULES) if (test.test(id)) tags.add(tag);
  return [...tags];
}

const TITLES: Record<string, string> = {
  'cap-ceramic': 'Capacitor',
  'cap-electrolytic': 'Capacitor',
  'resistor-network': 'Resistors',
  'dip-switch-4': 'DIP switch',
  'dip-switch-8': 'DIP switch',
  nano: 'Nano',
  'lcd-1602': 'LCD',
};

/** A short name for the parts list: chips by number, the rest in words, as the desk names them. */
export function partTitle(id: string): string {
  const def = PARTS[id];
  if (!def) return id;
  if (def.kind === 'dip') return id;
  if (def.kind === 'led') return 'LED';
  if (def.kind === 'display') return '7-segment';
  return TITLES[id] ?? def.title;
}

export interface BoardCount {
  name: string;
  /** Its tile's picture, in PART_IMAGES. */
  picture: string;
  count: number;
}

export interface BoardInfo {
  name: string;
  /** Its tile's picture, in PART_IMAGES. */
  picture: string;
  about: string;
}

/** What to buy for a board on the desk, or null for a rail that belongs to another board on the desk. */
export function boardKind(b: { type?: unknown; on?: unknown }, types: readonly string[]): BoardInfo | null {
  const type = String(b?.type ?? '');
  const piece = /^(core|strip)-(bb830|bb830-split|bb400)(?:-(top|bottom))?$/.exec(type);
  const parent = piece?.[1] === 'core' && !piece[3] ? piece[2] : piece ? null : type;
  const rail: BoardInfo = { name: 'Power rail', picture: 'rail', about: '' };
  if (piece?.[1] === 'strip' && piece[3]) return b.on || types.includes(`core-${piece[2]}`) ? null : rail;
  if (/^rail(-v)?(-\d+)?$/.test(type) || type === 'power-rail') return b.on ? null : rail;
  if (parent === 'bb830' || parent === 'bb830-split') return { name: 'Breadboard', picture: 'bb', about: '830 holes' };
  if (parent === 'bb400') return { name: 'Half breadboard', picture: 'half', about: '400 holes' };
  if (parent === 'mini') return { name: 'Mini breadboard', picture: 'mini', about: '170 holes' };
  return null;
}

/**
 * The boards to buy, first in a circuit's parts list, as the website lists them (src/shared/bom.ts):
 * a rail clipped to a board, or taken off one that's on the desk too, came with that board.
 */
export function boardsOf(doc: unknown): BoardCount[] {
  const boards = (doc as { boards?: { type?: unknown; on?: unknown }[] } | null)?.boards;
  if (!Array.isArray(boards)) return [];
  const types = boards.map((b) => String(b?.type ?? ''));
  const out = new Map<string, BoardCount>();
  for (const b of boards) {
    const item = boardKind(b, types);
    if (!item) continue;
    const had = out.get(item.name);
    if (had) had.count++;
    else out.set(item.name, { name: item.name, picture: item.picture, count: 1 });
  }
  return [...out.values()];
}
