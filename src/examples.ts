// The desk's built-in examples ("From Bredbord"), in its order (src/app/example-list.ts in the main project).
// Their documents and pictures are made by the desk itself the first time the app runs (ExampleMaker)
// and kept here, so their cards have pictures and their pages list their parts.
import AsyncStorage from './storage';
import { boardsOf, partsOf, type BoardCount, type PartCounts } from './parts';

export const EXAMPLES: { name: string }[] = [
  { name: 'NAND gate' },
  { name: '555 clock' },
  { name: '4-bit counter' },
  { name: '4-bit register' },
  { name: '8-bit computer clock' },
  { name: '6502 Hello world' },
  { name: '8-bit computer' },
  { name: 'Parking sensor' },
  { name: 'Keypad lock' },
  { name: 'LED ring' },
  { name: 'Weather station' },
  { name: 'Low-pass filter' },
  { name: 'Fuzz pedal' },
  { name: '6502 with BASIC' },
  { name: 'WiFi lamp' },
];

/** Bump when the desk's examples change, so they're made again. */
const VERSION = 4;
const docKey = (i: number): string => `examples/${VERSION}/doc/${i}`;
const pictureKey = (i: number): string => `examples/${VERSION}/picture/${i}`;

const listeners = new Set<() => void>();
export function onExamplesChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

/** Pictures read or saved since the app started, so one seen once shows at once after. */
const pictures = new Map<number, string | null>();

/** The picture if it's been read already (null: there isn't one yet), or undefined: not read yet. */
export function examplePictureNow(i: number): string | null | undefined {
  return pictures.get(i);
}

export async function saveExample(i: number, doc: unknown, jpeg: string): Promise<void> {
  await AsyncStorage.multiSet([
    [docKey(i), JSON.stringify(doc)],
    [pictureKey(i), jpeg],
  ]);
  pictures.set(i, jpeg);
  partCounts.delete(i);
  boardCounts.delete(i);
  listeners.forEach((fn) => fn());
}

export async function readExampleDoc(i: number): Promise<unknown | null> {
  try {
    return JSON.parse((await AsyncStorage.getItem(docKey(i))) ?? 'null');
  } catch {
    return null;
  }
}

export async function readExamplePicture(i: number): Promise<string | null> {
  const known = pictures.get(i);
  if (known) return known;
  const read = await AsyncStorage.getItem(pictureKey(i));
  pictures.set(i, read);
  return read;
}

const partCounts = new Map<number, PartCounts>();
const boardCounts = new Map<number, BoardCount[]>();

/** The example's parts if they've been counted already. */
export function examplePartsNow(i: number): PartCounts | undefined {
  return partCounts.get(i);
}

/** Its boards, counted along with its parts. */
export function exampleBoardsNow(i: number): BoardCount[] | undefined {
  return boardCounts.get(i);
}

export async function exampleParts(i: number): Promise<PartCounts> {
  const known = partCounts.get(i);
  if (known) return known;
  const doc = await readExampleDoc(i);
  const counted = partsOf(doc);
  if (doc) {
    partCounts.set(i, counted);
    boardCounts.set(i, boardsOf(doc));
  }
  return counted;
}

/** The examples not made yet. */
export async function missingExamples(): Promise<number[]> {
  // The ones an earlier version made are no use now, and a phone's storage is small.
  const old = (await AsyncStorage.getAllKeys()).filter(
    (k) => k.startsWith('examples/') && !k.startsWith(`examples/${VERSION}/`),
  );
  if (old.length) await AsyncStorage.multiRemove(old);
  const got = await AsyncStorage.multiGet(EXAMPLES.map((_, i) => pictureKey(i)));
  return got.flatMap(([, v], i) => (v ? [] : [i]));
}
