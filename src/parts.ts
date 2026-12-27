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
  const boards: Record<string, string> = { nano: 'Nano', uno: 'Uno', pico: 'Pico', esp32: 'ESP32' };
  const chips = Object.keys(parts).filter((id) => isChip(id) || id in boards);
  return chips.sort((a, b) => parts[b] - parts[a]).map((id) => boards[id] ?? id);
}

const RULES: [RegExp, string][] = [
  [/555/, 'Timers'],
  [/^74/, 'Logic'],
  [/^CD40/, 'Logic'],
  [/^(W65C|65C|6502|6522)/, 'CPU'],
  [/^(AT28|28C|62256)/, 'Memory'],
  [/^(nano|uno)$/, 'Arduino'],
  [/^pico$/, 'Raspberry Pi'],
  [/^esp32$/, 'ESP32'],
  [/^(lcd|7seg|tft|oled|matrix|tm1637)/, 'Displays'],
  [/^(buzzer|speaker|i2s-amp|amp-max98357)/, 'Sound'],
  [/^sensor/, 'Sensors'],
  [/^(servo|motor|stepper)/, 'Motors'],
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
  uno: 'Uno',
  pico: 'Pico',
  esp32: 'ESP32',
  'lcd-1602': 'LCD',
  'tft-st7735': 'TFT',
  'i2s-amp': 'Speaker',
  'amp-max98357': 'Speaker',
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
  count: number;
}

const KINDS = {
  bb830: { name: 'Full breadboard', holes: 830, rail: 100, picture: 'bb', core: 'core', railName: 'Full power rail' },
  'bb830-split': {
    name: 'Full breadboard',
    holes: 830,
    rail: 100,
    picture: 'bb',
    core: 'core',
    railName: 'Full power rail',
  },
  bb400: {
    name: 'Half breadboard',
    holes: 400,
    rail: 50,
    picture: 'half',
    core: 'halfCore',
    railName: 'Half power rail',
  },
} as const;
type Kind = keyof typeof KINDS;

/**
 * The boards on the desk, as the website's parts list names them (src/shared/bom.ts). Boards whose
 * rails clip on and off are counted by size, from their pieces wherever they are: a body and two rails
 * of its size make one breadboard, clipped on or lying loose. What's left over is a breadboard without
 * rails, or a power rail on its own.
 */
export function boardItems(boards: readonly { type?: unknown }[]): BoardInfo[] {
  const whole = new Map<Kind, number>();
  const cores = new Map<Kind, number>();
  const rails = new Map<Kind, number>();
  const other: Omit<BoardInfo, 'count'>[] = [];
  const add = (m: Map<Kind, number>, k: Kind): void => void m.set(k, (m.get(k) ?? 0) + 1);
  for (const b of boards) {
    const type = String(b?.type ?? '');
    const piece = /^(core|strip)-(bb830|bb830-split|bb400)(?:-(top|bottom))?$/.exec(type);
    const strip = /^rail(-v)?(?:-(\d+))?$/.exec(type);
    const holes = strip ? (strip[2] ? Number(strip[2]) : 50) : 0;
    if (piece) {
      if (piece[1] === 'core' && !piece[3]) add(cores, piece[2] as Kind);
      else if (piece[1] === 'strip' && piece[3]) add(rails, piece[2] as Kind);
    } else if (type in KINDS) add(whole, type as Kind);
    // A rail on its own as long as a BB830's is one of its rails.
    else if (holes === 50 || type === 'power-rail') add(rails, 'bb830');
    else if (strip && holes >= 10 && holes <= 100 && holes % 5 === 0)
      other.push({ name: `Power rail, ${holes} holes a row`, about: `${holes * 2} holes`, picture: 'rail' });
    else if (type === 'mini') other.push({ name: 'Mini breadboard', about: '170 holes', picture: 'mini' });
  }
  const out: BoardInfo[] = [];
  for (const k of Object.keys(KINDS) as Kind[]) {
    const kind = KINDS[k];
    let c = cores.get(k) ?? 0;
    let r = rails.get(k) ?? 0;
    const paired = Math.min(c, Math.floor(r / 2));
    c -= paired;
    r -= paired * 2;
    const full = (whole.get(k) ?? 0) + paired;
    if (full) out.push({ name: kind.name, about: `${kind.holes} holes`, picture: kind.picture, count: full });
    if (c)
      out.push({
        name: `${kind.name}, no rails`,
        about: `${kind.holes - 2 * kind.rail} holes`,
        picture: kind.core,
        count: c,
      });
    if (r) out.push({ name: kind.railName, about: `${kind.rail} holes`, picture: 'rail', count: r });
  }
  for (const o of other) out.push({ ...o, count: 1 });
  // One row per name: a split board and a whole one are both breadboards.
  const byName = new Map<string, BoardInfo>();
  for (const o of out) {
    const had = byName.get(o.name);
    if (had) had.count += o.count;
    else byName.set(o.name, { ...o });
  }
  return [...byName.values()];
}

/** The boards to buy, first in a circuit's parts list, as the website lists them. */
export function boardsOf(doc: unknown): BoardCount[] {
  const boards = (doc as { boards?: { type?: unknown }[] } | null)?.boards;
  if (!Array.isArray(boards)) return [];
  return boardItems(boards).map((b) => ({ name: b.name, picture: b.picture, count: b.count }));
}
