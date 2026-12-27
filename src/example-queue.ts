// Asks a desk for one example after another and keeps what it answers, each under its own place in the list.

export interface ExampleDesk {
  send(message: object): void;
  save(index: number, doc: unknown): Promise<void>;
  /** All made. */
  done(): void;
}

/** What to do with each message from the desk, for the examples named in `todo`. */
export function exampleQueue(todo: readonly number[], desk: ExampleDesk): (data: string) => void {
  const left = [...todo];
  const ask = (): void => desk.send({ type: 'example', index: left[0] });
  return (data) => {
    let m: { type: string; doc?: unknown };
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    if (!left.length) return;
    if (m.type === 'ready') return ask();
    if (m.type !== 'loaded') return;
    // Taken off before the next is asked for: a quick desk answers that one before this is over, and its answer would
    // be kept as this one's.
    const index = left.shift()!;
    void desk.save(index, m.doc).then(() => (left.length ? ask() : desk.done()));
  };
}
