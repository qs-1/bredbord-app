// Saving a circuit to a file and reading one back, the same .breadboard.json files the website saves and
// opens. Android's own pickers choose where: a folder to save into, a file to open.
import { Directory, File } from 'expo-file-system';

/** Bigger than any breadboard circuit, as on the website. */
const MAX_BYTES = 5 * 1024 * 1024;

const safeName = (name: string): string => name.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'circuit';

function fromBase64(b64: string): Uint8Array {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const clean = b64.replace(/[^A-Za-z0-9+/=]/g, '');
  const len = clean.length;
  const pad = clean.endsWith('==') ? 2 : clean.endsWith('=') ? 1 : 0;
  const out = new Uint8Array((len * 3) / 4 - pad);
  let j = 0;
  for (let i = 0; i < len; i += 4) {
    const a = chars.indexOf(clean[i]);
    const b = chars.indexOf(clean[i + 1]);
    const c = chars.indexOf(clean[i + 2]);
    const d = chars.indexOf(clean[i + 3]);
    out[j++] = (a << 2) | (b >> 4);
    if (c >= 0) out[j++] = ((b & 15) << 4) | (c >> 2);
    if (d >= 0) out[j++] = ((c & 3) << 6) | d;
  }
  return out;
}

async function pickAndWrite(filename: string, mime: string, data: string | Uint8Array): Promise<string | null> {
  let folder: Directory;
  try {
    folder = await Directory.pickDirectoryAsync();
  } catch {
    return null;
  }
  const file = folder.createFile(filename, mime);
  await file.write(data);
  return file.name;
}

/** Asks for a folder and writes the circuit there. The file's name, or null if no folder was picked. */
export const saveToFile = (name: string, doc: unknown): Promise<string | null> =>
  pickAndWrite(`${safeName(name)}.breadboard.json`, 'application/json', JSON.stringify(doc, null, 2));

/** Asks for a folder and writes a PDF file there. The file's name, or null if no folder was picked. */
export const savePdfToFile = (filename: string, base64: string): Promise<string | null> =>
  pickAndWrite(filename, 'application/pdf', fromBase64(base64));

/** Asks for a folder and writes a parts CSV file there. The file's name, or null if no folder was picked. */
export const saveCsvToFile = (name: string, csv: string): Promise<string | null> =>
  pickAndWrite(`${safeName(name)} parts.csv`, 'text/csv', csv);

/** Asks for a file and reads it as a circuit document: its name and contents, or null if none was picked. */
export async function openFile(): Promise<{ name: string; doc: unknown } | null> {
  const picked = await File.pickFileAsync({ mimeTypes: ['application/json', 'application/octet-stream', 'text/*'] });
  if (picked.canceled) return null;
  const file = picked.result;
  if ((file.size ?? 0) > MAX_BYTES) throw new Error('That file is too big to be a breadboard circuit');
  try {
    return { name: file.name, doc: JSON.parse(await file.text()) };
  } catch {
    throw new Error('That file isn’t a breadboard circuit');
  }
}
