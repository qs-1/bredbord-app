/**
 * Whether what comes from a web view is its page's own. The desk says a pass before each message, the first of them
 * before it shows anything of anyone else's; after that, nothing without it counts. A frame in the desk (the page an
 * ESP32 serves) could send here too. The other pages have no pass, and nothing of anyone else's in them.
 */
export class Pass {
  private pass: string | null = null;

  /** The page's words out of `data`, or null for what isn't its. */
  own(data: string): string | null {
    const said = /^~\w+~/.exec(data)?.[0] ?? '';
    this.pass ??= said;
    return said === this.pass ? data.slice(said.length) : null;
  }

  /** The page is being loaded again, and will have another. */
  reset(): void {
    this.pass = null;
  }
}
