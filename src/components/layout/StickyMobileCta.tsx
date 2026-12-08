import { CLINIC } from "@/content/clinic";

/**
 * Book + tap-to-call bar, fixed to the bottom of the viewport at ≤767px.
 *
 * The content doc pairs this with every closing CTA band (29 pages). Rendering
 * it from the layout gives one instance per page regardless of how many bands
 * the page carries.
 *
 * Its height is pinned to `--hhcp-sticky-cta-h` rather than left to its own
 * padding, because the hero subtracts that token from its height to fill the
 * screen exactly. A bar that sized itself would put the two out of step.
 *
 * This is `position: fixed` only — no scroll listener, no IntersectionObserver.
 * See AGENTS.md.
 *
 * ⚠️ The right padding is not symmetrical with the left, and it is not a
 * style choice. The Tellix chat launcher is fixed to the bottom-right corner
 * of the viewport and sat on top of the Call us button, so a tap on the right
 * end of this bar opened the chat instead of dialling. `--hhcp-chat-launcher-w`
 * holds that corner clear. Both buttons are narrower for it, which is why
 * Call us sizes to its text rather than taking an equal half — at 390px two
 * equal halves put "Book a consultation" onto two lines.
 */
export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex h-[var(--hhcp-sticky-cta-h)] items-center gap-2 border-t border-[color:var(--hhcp-base-20)] bg-[color:var(--hhcp-white)] pl-3 pr-[var(--hhcp-chat-launcher-w)] min-[768px]:hidden">
      <a href="/quiz/" className="hhcp-btn flex-1 text-center">
        Book a consultation
      </a>
      <a
        href={CLINIC.phoneHref}
        className="shrink-0 rounded-[var(--hhcp-radius-pill)] border border-[color:var(--hhcp-primary)] px-4 py-3 text-center font-dm-sans text-[length:var(--hhcp-text-s)] font-medium text-[color:var(--hhcp-primary)]"
      >
        Call us
      </a>
    </div>
  );
}
