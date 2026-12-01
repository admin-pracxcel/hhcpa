/**
 * The marketing consent on the contact and discharge forms.
 *
 * ─── WHY THIS EXISTS, WHICH IS NOT THE REASON IT WAS ASKED FOR ─────────────
 *
 * Added 2026-12-01 on Bilal's instruction, so Tellix can "automate follow ups
 * via sms/calls". Worth recording that the follow-up itself never needed it:
 * a message about the enquiry someone just submitted is the service they
 * asked for, not marketing. That is already covered twice over, by the
 * "We may text you about your enquiry." hint under every phone field and by
 * the Privacy Policy's AI-assisted communications section, which names
 * "phone, text message ... responding to enquiries and sending follow-up
 * messages".
 *
 * So this is a forward-looking consent. It banks permission for the day the
 * clinic actually markets, rather than gating anything happening today.
 *
 * ⚠️ That distinction is load-bearing in the wording. Nothing here may imply
 * that a reply to an enquiry depends on ticking it — if a patient believes
 * service contact is conditional, they tick it to be safe, and the consent
 * stops meaning anything. Hence "will not affect my enquiry", stated rather
 * than implied.
 *
 * ─── WHY IT NAMES CALLS ────────────────────────────────────────────────────
 *
 * Messages and calls sit under different Acts. The Spam Act 2003 covers SMS
 * and email; telemarketing calls are the Do Not Call Register Act 2006, and
 * ringing a number on the register needs express consent. The quiz's
 * "I consent to receive marketing communications" never says phone or call,
 * so a reader ticking it has agreed to messages and nothing more. This names
 * both channels because the call consent is the one that cannot be
 * retrofitted later.
 *
 * ⚠️ The site therefore has TWO marketing consent wordings: this one, and
 * `QUIZ_CONSENTS`' `marketing` entry in content/quiz.ts, which is older and
 * covers messages only. That is a real inconsistency and it is deliberate
 * only in the sense that changing a live quiz's consent text was not asked
 * for. Aligning them means bumping `CONSENT_VERSION` there; raise it with
 * Bilal rather than doing it quietly.
 *
 * ─── THE DISCHARGE FORM ────────────────────────────────────────────────────
 *
 * /discharge/ carries 15% off for transferring care. A consent checkbox on a
 * page with a discount is where consent stops being freely given, if a reader
 * cannot tell the two are unrelated. Flagged to Bilal on 2026-12-01 with the
 * option of extra separation; he chose the same treatment as the contact
 * form. The "will not affect my enquiry" clause is doing that work on its
 * own, which is why it is in the sentence rather than in a note beside it.
 */

/**
 * Bumped whenever `MARKETING_CONSENT_LABEL` changes.
 *
 * Recorded against every submission that carries the consent, so a tick
 * banked today can be shown to be a tick against today's words. A consent
 * with no record of its wording is not a consent you can rely on.
 *
 * Separate from quiz.ts's `CONSENT_VERSION` because the two sets of wording
 * change independently. See the warning above.
 */
export const MARKETING_CONSENT_VERSION = "2026-12-01";

/** The field name the payload carries to n8n. */
export const MARKETING_CONSENT_FIELD = "marketing_consent";

/**
 * Names the sender, both channels, that it is optional, that it changes
 * nothing about the enquiry, and the opt-out. Every clause is load-bearing —
 * see the header before shortening it.
 */
export const MARKETING_CONSENT_LABEL =
  "I consent to receiving marketing by text message and phone call from Horizon Health Care Partners. This is optional, will not affect my enquiry, and I can opt out at any time.";
