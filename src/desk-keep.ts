// Keeps the circuit on the desk in My circuits, for the Workbench. The desk sends the whole circuit a
// moment after each change (src/embed.ts in the main project), and a newer version of it can come down
// from the account at any time. So this knows which stored text the desk's changes were made to (`over`),
// and nothing goes over a version the desk never had:
//
//   - with nothing unsaved on the desk, a newer version is put on it;
//   - a change made meanwhile stays, and the other version is kept beside it as a copy;
//   - a circuit the desk can't show all of (made with a newer version of Bredbord) is never saved over:
//     the first change to it makes a copy;
//   - a save the phone refuses is said, and tried again;
//   - one that's only played (play.ts) isn't kept at all, whatever the desk says of it.
//
// Everything is done in turn, in the order the desk said it, so each step sees what the last one left.
import { circuitNow, getCircuit, holdOnDesk, openCircuit, saveCircuit, type CircuitInfo } from './circuits';
import { aboutSecrets, secretsIn } from './generated/secrets';
import { partTitle } from './parts';

export interface Workspace {
  /** Sends the desk a message. */
  send(message: object): void;
  /**
   * What's on the desk as a new one of My circuits: an example's or a new circuit's first change, or a
   * copy of `from`, which stays as it is.
   */
  make(doc: unknown, from: CircuitInfo | null): Promise<CircuitInfo>;
  /** A short word to the person. */
  say(text: string): void;
  /** Something they need to have read before they go on. */
  tell(title: string, message: string): void;
  /** The circuit couldn't be put on the desk, so there's nothing to work on. */
  cantOpen(why: string): void;
  /** The phone wouldn't keep the desk's changes: said once, until a save works again. */
  cantSave(): void;
}

/** How long before a save that failed is tried again. */
const AGAIN_MS = 10_000;

/** A document put on the desk, until the desk says it's there. */
interface Load {
  key: number;
  doc: unknown;
  text: string;
  /** It's a newer version of the one that was there. */
  newer: boolean;
}

export class DeskKeep {
  /** The one of My circuits on the desk. Null for an example, someone's shared one or a new one until it's changed. */
  id: Promise<string> | null;
  /** The stored text the desk has, or null when nothing's stored yet. Undefined until the desk has it. */
  private over: string | null | undefined;
  /** The desk shows everything in the circuit, so saving over it loses nothing. */
  private whole = true;
  /** It's been said that there's a password in a shared circuit's program. */
  private warned = false;
  private loads: Load[] = [];
  private keys = 0;
  /** The number of the last document from the desk that's been saved. */
  private saved = 0;
  /** What the desk last sent, while the phone hasn't kept it. */
  private unkept: { doc: unknown; n: number | undefined } | null = null;
  private said = false;
  private again: ReturnType<typeof setTimeout> | undefined;
  private turn: Promise<void> = Promise.resolve();
  private letGo: () => void = () => undefined;
  private closed = false;

  private readonly workspace: Workspace;
  private readonly played: boolean;

  constructor(id: string | null, workspace: Workspace, played = false) {
    this.workspace = workspace;
    this.played = played;
    this.id = id === null ? null : Promise.resolve(id);
    if (id !== null) this.hold(id);
  }

  private inTurn(work: () => Promise<void>): Promise<void> {
    this.turn = this.turn.then(work).catch(() => undefined);
    return this.turn;
  }

  private hold(id: string): void {
    this.letGo();
    if (!this.closed) this.letGo = holdOnDesk(id, () => void this.newer());
  }

  /** The workbench is gone. What the desk said before that is still dealt with. */
  close(): void {
    this.closed = true;
    this.letGo();
    clearTimeout(this.again);
  }

  /** The phone hasn't got the desk's last changes. */
  get unsaved(): boolean {
    return this.unkept !== null;
  }

  /** The circuit has something in it the desk can't show. */
  get partial(): boolean {
    return !this.whole;
  }

  /** Once everything the desk has said so far is dealt with, and a save that failed was tried again. */
  settled(): Promise<void> {
    return this.inTurn(async () => {
      if (this.unkept) await this.save(this.unkept.doc, this.unkept.n);
    });
  }

  /** Puts the circuit on the desk, which has just started. */
  open(): Promise<void> {
    return this.inTurn(async () => {
      if (!this.id) return;
      // A desk that started over knows nothing of what was said to the one before.
      this.over = undefined;
      this.loads = [];
      this.saved = 0;
      try {
        const { doc, text } = await openCircuit(await this.id);
        // Named and nothing put on it yet: the empty desk is right.
        if (text === null) this.over = null;
        else this.load(doc, text, false, await this.id);
      } catch {
        this.workspace.cantOpen('It couldn’t be opened');
      }
    });
  }

  /** The new circuit on the desk was given a name, so it's kept from now on, empty as it is. */
  named(made: Promise<string>): void {
    this.id = made;
    void this.inTurn(async () => {
      try {
        this.hold(await made);
        this.over = null;
      } catch {
        this.id = null;
        this.failed();
      }
    });
  }

  private load(doc: unknown, text: string, newer: boolean, id: string): void {
    const key = ++this.keys;
    // A remix has somebody else's program in it, and the desk says so over a page that serves. The examples are ours.
    const from = circuitNow(id)?.remixOf;
    const theirs = from && from.by !== 'Bredbord' ? { theirs: 'Remix' } : {};
    this.loads.push({ key, doc, text, newer });
    // A newer one says which document was the last saved: the desk only takes it if it hasn't changed since.
    this.workspace.send({ type: 'load', doc, key, ...(newer ? { after: this.saved } : {}), ...theirs });
  }

  /** The account's newer version took the stored one's place. */
  private newer(): Promise<void> {
    return this.inTurn(async () => {
      if (!this.id || this.closed) return;
      const { doc, text } = await openCircuit(await this.id);
      if (text !== null && text !== this.over && text !== this.loads.at(-1)?.text)
        this.load(doc, text, true, await this.id);
    });
  }

  /** The load the desk answers. A desk from before they had keys answers them in order. */
  private answered(key: number | undefined): Load | undefined {
    const at = key === undefined ? 0 : this.loads.findIndex((l) => l.key === key);
    return at < 0 ? undefined : this.loads.splice(0, at + 1).at(-1);
  }

  /** The desk has a circuit on it: `shown`, all of it (`whole`) or not. */
  loaded(shown: unknown, key?: number, whole?: boolean): Promise<void> {
    return this.inTurn(async () => {
      const load = this.answered(key);
      if (!load) return;
      this.over = load.text;
      this.whole = whole ?? !lessThan(shown, load.doc);
      if (!this.whole)
        this.workspace.tell(
          'Some of this circuit can’t be shown here',
          'Changes you make go into a copy, and the original stays as it is.',
        );
      else if (load.newer) this.workspace.say('Updated with the newer version from your account');
    });
  }

  /** The desk can't open a circuit at all, and still has what it had. */
  unopened(key: number, why: string): Promise<void> {
    return this.inTurn(async () => {
      const load = this.answered(key);
      if (!load) return;
      if (!load.newer) return this.workspace.cantOpen(why);
      this.over = load.text;
      this.whole = false;
      this.workspace.tell(
        'A newer version is in your account',
        `It can’t be opened here, so changes you make to this one go into a copy. ${why}.`,
      );
    });
  }

  /** The circuit changed: the `n`th document the desk has sent. */
  changed(doc: unknown, n?: number): Promise<void> {
    return this.inTurn(() => this.save(doc, n));
  }

  private async save(doc: unknown, n: number | undefined): Promise<void> {
    if (this.played) return;
    clearTimeout(this.again);
    // The desk answers in order, so a newer version it hasn't taken by now it won't: this came first.
    if (n !== undefined) this.loads = this.loads.filter((l) => !l.newer);
    try {
      const id = this.id && (await this.id);
      // Only where this desk has the circuit, all of it. Without that it goes beside it.
      const text = id && this.whole && this.over !== undefined ? await saveCircuit(id, doc, this.over) : null;
      if (text !== null) this.over = text;
      else {
        const from = id ? await getCircuit(id) : null;
        const made = await this.workspace.make(doc, from);
        this.id = Promise.resolve(made.id);
        this.hold(made.id);
        this.over = JSON.stringify(doc);
        this.whole = true;
        this.loads = [];
        if (from) this.workspace.say(`Your changes are in a copy, “${made.name}”. The original stays as it was`);
      }
      // (One deleted meanwhile isn't in the list any more, and isn't shared.)
      if (id && !this.warned && (circuitNow(id)?.visibility ?? 'me') !== 'me') {
        // It's shared already, so there's no asking before that.
        const found = secretsIn(doc);
        this.warned = found.length > 0;
        if (this.warned) this.workspace.tell('This circuit is shared', aboutSecrets(found, partTitle));
      }
      this.saved = n ?? 0;
      this.unkept = null;
      this.said = false;
    } catch {
      this.unkept = { doc, n };
      this.failed();
    }
  }

  private failed(): void {
    // Once, not at every change and every try.
    if (!this.said) this.workspace.cantSave();
    this.said = true;
    if (!this.closed) this.again = setTimeout(() => void this.settled(), AGAIN_MS);
  }
}

/** Whether the desk shows fewer things than the document has: what a desk from before `whole` leaves unsaid. */
function lessThan(shown: unknown, doc: unknown): boolean {
  const count = (d: unknown, what: string): number => {
    const list = (d as Record<string, unknown> | null)?.[what];
    return Array.isArray(list) ? list.length : 0;
  };
  return ['boards', 'parts', 'wires', 'probes', 'notes', 'supplies', 'meters', 'scopes', 'generators'].some(
    (what) => count(shown, what) < count(doc, what),
  );
}
