// Parts list CSV export matching the website (src/shared/bom.ts): References, Quantity, Part, Description.
import { PARTS } from './generated/parts';
import { boardItems } from './parts';

interface PartDoc {
  id: string;
  def: string;
  value?: number;
}

interface DocShape {
  boards?: { type?: unknown }[];
  parts?: PartDoc[];
}

function formatOhms(ohms: number): string {
  const trim = (v: number): string => String(Number(v.toFixed(2)));
  if (ohms >= 1e6) return `${trim(ohms / 1e6)} MΩ`;
  if (ohms >= 1e3) return `${trim(ohms / 1e3)} kΩ`;
  return `${trim(ohms)} Ω`;
}

function formatFarads(farads: number): string {
  const trim = (v: number): string => String(Number(v.toPrecision(3)));
  if (farads >= 1e-8 * 0.999) return `${trim(farads * 1e6)} µF`;
  if (farads >= 1e-9 * 0.999) return `${trim(farads * 1e9)} nF`;
  return `${trim(farads * 1e12)} pF`;
}

function formatHenries(henries: number): string {
  const trim = (v: number): string => String(Number(v.toPrecision(3)));
  if (henries >= 0.9995) return `${trim(henries)} H`;
  if (henries >= 0.9995e-3) return `${trim(henries * 1e3)} mH`;
  return `${trim(henries * 1e6)} µH`;
}

const NAMES: Record<string, string> = {
  'cap-ceramic': 'Ceramic capacitor',
  'cap-electrolytic': 'Electrolytic capacitor',
  'resistor-network': 'Resistor network',
  'dip-switch-4': 'DIP switch',
  'dip-switch-8': 'DIP switch',
  nano: 'Arduino Nano',
  uno: 'Arduino Uno',
  pico: 'Raspberry Pi Pico',
  esp32: 'ESP32 board (NodeMCU-32S)',
  'lcd-1602': 'LCD',
  'tft-st7735': 'TFT screen',
  'i2s-amp': 'I2S amplifier',
  'amp-max98357': 'I2S amplifier',
  '2N3904': 'NPN transistor',
  '2N3906': 'PNP transistor',
};

const LED_COLOURS = new Set(['red', 'green', 'yellow', 'blue', 'white']);

function partName(id: string): string {
  const d = PARTS[id];
  if (!d) return id;
  if (d.kind === 'dip') return id;
  if (d.kind === 'led') {
    const colour = id.slice(4);
    return LED_COLOURS.has(colour) ? `${colour[0].toUpperCase()}${colour.slice(1)} LED` : 'LED';
  }
  if (d.kind === 'display') return '7-segment display';
  return NAMES[id] ?? d.title;
}

function refPrefix({ kind, ref }: { kind: string; ref?: string }): string {
  switch (kind) {
    case 'module':
      return ref ?? 'U';
    case 'dip':
    case 'nano':
    case 'uno':
    case 'pico':
    case 'esp32':
    case 'lcd':
    case 'tft':
    case 'amp':
      return 'U';
    case 'resistor':
      return 'R';
    case 'network':
      return 'RN';
    case 'capacitor':
      return 'C';
    case 'inductor':
      return 'L';
    case 'led':
    case 'diode':
      return 'D';
    case 'transistor':
      return 'Q';
    case 'pot':
      return 'RV';
    case 'button':
    case 'slide':
    case 'pushswitch':
    case 'dipswitch':
      return 'S';
    case 'display':
    case 'bargraph':
      return 'DS';
    case 'power':
      return 'PS';
    default:
      return '';
  }
}

/** What a resistor is made for, where that's more than the usual ¼ W. */
const WATTS: Record<string, string> = {
  'resistor-half': ' ½ W',
  'resistor-1w': ' 1 W',
  'resistor-2w': ' 2 W',
  'resistor-5w': ' 5 W',
};

function partLabel(p: PartDoc): string | null {
  const def = PARTS[p.def];
  if (!def) return null;
  switch (def.kind) {
    case 'resistor':
      return `${formatOhms(p.value ?? 470)}${WATTS[p.def] ?? ''} resistor`;
    case 'network':
      return `${formatOhms(p.value ?? 1000)} resistor network`;
    case 'pot':
      return `${formatOhms(p.value ?? 1e6)} potentiometer`;
    case 'capacitor':
      return `${formatFarads(p.value ?? 1e-6)} ${p.def === 'cap-electrolytic' ? 'electrolytic' : 'ceramic'} capacitor`;
    case 'inductor':
      return `${formatHenries(p.value ?? 10e-3)} inductor`;
    default:
      return partName(p.def);
  }
}

function byRef(a: string, b: string): number {
  const [, pa, na] = /^([A-Z]+)(\d+)$/.exec(a) ?? ['', a, '0'];
  const [, pb, nb] = /^([A-Z]+)(\d+)$/.exec(b) ?? ['', b, '0'];
  return pa.localeCompare(pb) || Number(na) - Number(nb);
}

const cell = (v: string | number): string => {
  const s = String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Builds the parts CSV (with UTF-8 BOM for Excel). */
export function partsCsv(raw: unknown): string {
  const doc = (raw ?? {}) as DocShape;
  const boards = Array.isArray(doc.boards) ? doc.boards : [];
  const parts = Array.isArray(doc.parts) ? doc.parts : [];

  const groups = new Map<string, { refs: string[]; part: string; about: string }>();
  let boardCount = 0;
  for (const item of boardItems(boards)) {
    const refs: string[] = [];
    for (let i = 0; i < item.count; i++) refs.push(`BB${++boardCount}`);
    groups.set(`board\n${item.name}`, { refs, part: item.name, about: item.about });
  }

  const refCounts = new Map<string, number>();
  for (const p of parts) {
    const def = PARTS[p?.def];
    const prefix = def ? refPrefix(def) : '';
    if (!prefix) continue;
    const n = (refCounts.get(prefix) ?? 0) + 1;
    refCounts.set(prefix, n);
    const ref = `${prefix}${n}`;
    const part = partLabel(p);
    if (!part) continue;
    const about = def.kind === 'pot' ? '' : def.subtitle;
    const key = `${p.def}\n${part}`;
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { refs: [], part, about }));
    g.refs.push(ref);
  }

  const rows = [...groups.values()].map((g) => ({ ...g, refs: g.refs.sort(byRef) }));
  rows.sort((a, b) => byRef(a.refs[0], b.refs[0]));
  const lines = [
    ['References', 'Quantity', 'Part', 'Description'],
    ...rows.map((g) => [g.refs.join(', '), g.refs.length, g.part, g.about]),
  ];
  return `\ufeff${lines.map((l) => l.map(cell).join(',')).join('\r\n')}\r\n`;
}
