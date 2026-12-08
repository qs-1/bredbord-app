// Saving a circuit to a file and reading one back, the same .breadboard.json files the website saves and
// opens. Android's own pickers choose where: a folder to save into, a file to open.
import { Directory, File } from 'expo-file-system';

/** Bigger than any breadboard circuit, as on the website. */
const MAX_BYTES = 5 * 1024 * 1024;

const safeName = (name: string): string => name.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'circuit';

/** Asks for a folder and writes the circuit there. The file's name, or null if no folder was picked. */
export async function saveToFile(name: string, doc: unknown): Promise<string | null> {
  let folder: Directory;
  try {
    folder = await Directory.pickDirectoryAsync();
  } catch {
    return null;
  }
  const file = folder.createFile(`${safeName(name)}.breadboard.json`, 'application/json');
  await file.write(JSON.stringify(doc, null, 2));
  return file.name;
}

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
