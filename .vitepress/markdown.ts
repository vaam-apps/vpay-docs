import type MarkdownIt from "markdown-it";

/**
 * Two authoring conventions, both resolved here so a page never hard-codes a
 * version:
 *
 *   [text](vpay:docs/flows/money.md)   -> vpay's file AT THE LOCKED TAG, or at
 *                                        the archive commit for a page that
 *                                        left vpay (vpay.lock.json)
 *   [text](skill:vpay-payments)        -> the skill AT THE LOCKED REF
 *
 * A hard-coded `blob/v0.4.1/...` would be wrong the day the lock moves and
 * nothing would say so. tools/verify-parity.mjs reads the same two schemes and
 * fails a link whose target does not exist in the checkout it is given.
 */
export interface Lock {
  vpay: {
    repository: string;
    tag: string;
    ref: string;
    archive?: { ref: string; prefixes: string[] };
  };
  skills: { repository: string; ref: string };
}

export function vpayUrl(lock: Lock, path: string): string {
  const [p, hash] = path.split("#");
  const clean = p!.replace(/^\/+/, "").replace(/\/+$/, "");
  // A page that left vpay is linked at the archive commit, the last that has it.
  const archive = lock.vpay.archive;
  const at =
    archive && archived(archive.prefixes, clean) ? archive.ref : lock.vpay.tag;
  // GitHub redirects /blob/ to /tree/ for a directory, so one form serves both.
  return `https://github.com/${lock.vpay.repository}/blob/${at}/${clean}${hash ? `#${hash}` : ""}`;
}

/** Whether `path` sits under one of the archive's prefixes. */
export function archived(prefixes: string[], path: string): boolean {
  return prefixes.some((prefix) =>
    prefix.endsWith("/")
      ? path.startsWith(prefix) || `${path}/` === prefix
      : path === prefix,
  );
}

export function skillUrl(lock: Lock, name: string): string {
  return `https://github.com/${lock.skills.repository}/tree/${lock.skills.ref}/skills/${name}`;
}

export function vpayMarkdown(lock: Lock) {
  return (md: MarkdownIt) => {
    md.core.ruler.after("inline", "vpay-links", (state) => {
      for (const block of state.tokens) {
        for (const t of block.children ?? []) {
          if (t.type !== "link_open") continue;
          const href = t.attrGet("href") ?? "";
          if (href.startsWith("vpay:"))
            t.attrSet("href", vpayUrl(lock, href.slice(5)));
          else if (href.startsWith("skill:"))
            t.attrSet("href", skillUrl(lock, href.slice(6)));
        }
      }
    });

    // `::: code-group POST /v1/payment_intents` titles the group: the text after
    // the name becomes the label at the left of the tab bar (the charter's
    // code block). The base theme ignores it.
    const groupOpen = md.renderer.rules["container_code-group_open"];
    if (groupOpen) {
      md.renderer.rules["container_code-group_open"] = (
        tokens,
        idx,
        options,
        env,
        self,
      ) => {
        const html = groupOpen(tokens, idx, options, env, self);
        const title = tokens[idx]!.info.trim()
          .slice("code-group".length)
          .trim();
        return title
          ? html.replace(
              '<div class="tabs">',
              `<div class="tabs"><span class="vd-cg-title">${md.utils.escapeHtml(title)}</span>`,
            )
          : html;
      };
    }

    // ```mermaid fences become <Mermaid>, rendered on the client (mermaid
    // needs a DOM) and re-rendered when the reader toggles dark mode.
    const fence = md.renderer.rules.fence!;
    md.renderer.rules.fence = (tokens, idx, options, env, self) => {
      const token = tokens[idx]!;
      if (token.info.trim() === "mermaid") {
        return `<Mermaid code="${encodeURIComponent(token.content)}" />`;
      }
      return fence(tokens, idx, options, env, self);
    };
  };
}
