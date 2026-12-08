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
 *
 * Both buttons stand `--hhcp-chat-launcher-size` tall so the row sits level
 * with the bubble beside it, and both are anchored to the bottom of the bar
 * by the launcher's own inset rather than centred in it — centred, they came
 * out 4px below the bubble, which is just enough to read as crooked when the
 * three sit in a row. Taking both numbers from the launcher's tokens makes
 * them line up by construction instead of by coincidence.
 *
 * The height is set here, on these two instances, and NOT on `.hhcp-btn`:
 * that class is the site's pill button and is 36px tall in every hero and
 * CTA band on the site. Raising it in globals.css to tidy this one bar would
 * resize every button on every page.
 */
export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex h-[var(--hhcp-sticky-cta-h)] items-end gap-2 border-t border-[color:var(--hhcp-base-20)] bg-[color:var(--hhcp-white)] pb-[var(--hhcp-chat-launcher-inset)] pl-3 pr-[var(--hhcp-chat-launcher-w)] min-[768px]:hidden">
      <a
        href="/quiz/"
        className="hhcp-btn h-[var(--hhcp-chat-launcher-size)] flex-1 text-center"
      >
        Book a consultation
      </a>
      <a
        href={CLINIC.phoneHref}
        className="inline-flex h-[var(--hhcp-chat-launcher-size)] shrink-0 items-center justify-center rounded-[var(--hhcp-radius-pill)] border border-[color:var(--hhcp-primary)] px-4 text-center font-dm-sans text-[length:var(--hhcp-text-s)] font-medium text-[color:var(--hhcp-primary)]"
      >
        Call us
      </a>
    </div>
  );
}
