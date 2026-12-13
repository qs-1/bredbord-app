// Saving and opening files on the website: a save is the browser's download, an open its file picker.
// The same .breadboard.json files as the rest of the site.
const MAX_BYTES = 5 * 1024 * 1024;

const safeName = (name: string): string => name.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'circuit';

function download(filename: string, mime: string, data: BlobPart): string {
  const url = URL.createObjectURL(new Blob([data], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
  return filename;
}

function fromBase64(b64: string): Uint8Array<ArrayBuffer> {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Downloads the circuit as a file. The file's name. */
export const saveToFile = async (name: string, doc: unknown): Promise<string | null> =>
  download(`${safeName(name)}.breadboard.json`, 'application/json', JSON.stringify(doc, null, 2));

export const savePdfToFile = async (filename: string, base64: string): Promise<string | null> =>
  download(filename, 'application/pdf', fromBase64(base64));

export const saveCsvToFile = async (name: string, csv: string): Promise<string | null> =>
  download(`${safeName(name)} parts.csv`, 'text/csv', csv);

/** The browser's file picker; the circuit read from the file, or null if none was picked. */
export function openFile(): Promise<{ name: string; doc: unknown } | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (!file) return resolve(null);
      if (file.size > MAX_BYTES) return reject(new Error('That file is too big to be a breadboard circuit'));
      file
        .text()
        .then((text) => resolve({ name: file.name, doc: JSON.parse(text) }))
        .catch(() => reject(new Error('That file isn’t a breadboard circuit')));
    });
    input.addEventListener('cancel', () => resolve(null));
    input.click();
  });
}
