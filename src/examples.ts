// The desk's built-in examples ("From Bredbord"), in its order (src/app/example-list.ts in the main project).
// Their documents are made by the desk itself the first time the app runs (ExampleMaker) and kept here, so
// their pages list their parts. Their pictures are the website's own, and come with the app.
import { Asset } from 'expo-asset';
import AsyncStorage from './storage';
import { EXAMPLE_IMAGES } from './generated/images';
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
  { name: 'Running light' },
];

/** Bump when the desk's examples change, so they're made again. */
const VERSION = 7;
const docKey = (i: number): string => `examples/${VERSION}/doc/${i}`;

const listeners = new Set<() => void>();
export function onExamplesChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

/** Where its picture is, for an Image to show. */
export function examplePicture(i: number): string {
  const image = Asset.fromModule(EXAMPLE_IMAGES[i]);
  return image.localUri ?? image.uri;
}

export async function saveExample(i: number, doc: unknown): Promise<void> {
  await AsyncStorage.setItem(docKey(i), JSON.stringify(doc));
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
  const got = await AsyncStorage.multiGet(EXAMPLES.map((_, i) => docKey(i)));
  return got.flatMap(([, v], i) => (v ? [] : [i]));
}
