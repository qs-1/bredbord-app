// The desk's built-in examples ("From Bredbord"), in its order (src/app/example.ts in the main project).
// Their documents and pictures are made by the desk itself the first time the app runs (ExampleMaker)
// and kept here, so their cards have pictures and their pages list their parts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { partsOf, type PartCounts } from './parts';

export const EXAMPLES: { name: string; description: string }[] = [
  { name: 'NAND gate', description: 'Two buttons, one gate, one LED. The place to start' },
  { name: '555 clock', description: 'A blinking LED from the classic timer chip' },
  { name: '4-bit counter', description: 'Counts to fifteen in binary, then starts again' },
  { name: '4-bit register', description: 'Holds a number until it is told to change' },
  { name: '8-bit computer clock', description: 'Free running, or one step at a time' },
];

/** Bump when the desk's examples change, so they're made again. */
const VERSION = 1;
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

/** The example's parts if they've been counted already. */
export function examplePartsNow(i: number): PartCounts | undefined {
  return partCounts.get(i);
}

export async function exampleParts(i: number): Promise<PartCounts> {
  const known = partCounts.get(i);
  if (known) return known;
  const doc = await readExampleDoc(i);
  const counted = partsOf(doc);
  if (doc) partCounts.set(i, counted);
  return counted;
}

/** The examples not made yet. */
export async function missingExamples(): Promise<number[]> {
  const got = await AsyncStorage.multiGet(EXAMPLES.map((_, i) => pictureKey(i)));
  return got.flatMap(([, v], i) => (v ? [] : [i]));
}
