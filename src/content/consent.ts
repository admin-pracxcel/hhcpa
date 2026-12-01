/**
 * The enquiry-contact consent on the contact and discharge forms.
 *
 * ─── THIS IS NOT A MARKETING CONSENT ───────────────────────────────────────
 *
 * It says one thing: the person is happy to be contacted about the enquiry
 * they just sent. Nothing here permits marketing, and nothing downstream may
 * treat it as though it does.
 *
 * It was a marketing consent for about an hour on 2026-12-01 and Bilal was
 * right to take it back: Tellix follows up on enquiries, which is the service
 * the person asked for, not promotion. Recorded because the distinction is
 * the whole design.
 *
 * ⚠️ Hence `CONTACT_CONSENT_KEY`, and hence it is NOT "marketing". The quiz
 * writes a real marketing consent to `consents.marketing.given` — see
 * QUIZ_CONSENTS in content/quiz.ts — and if this wrote there too, the two
 * would be indistinguishable in n8n. A campaign built later on
 * `consents.marketing.given` would then market to people who agreed only to
 * a reply about their enquiry. Keep the keys apart.
 *
 * ─── IT IS NOT LEGALLY REQUIRED, AND THAT IS WORTH KNOWING ─────────────────
 *
 * Replying to someone who handed over their number in an enquiry form needs
 * no tick. The Spam Act 2003 takes consent as inferred from the enquiry; the
 * Do Not Call Register Act 2006 covers unsolicited telemarketing, which a
 * call back about a person's own request is not. The site already discloses
 * it twice: "We may text you about your enquiry." under every phone field,
 * and the Privacy Policy's AI-assisted communications section.
 *
 * So this exists because Tellix's automation keys on a flag, not because the
 * law wants one. The cost is real and should not be forgotten: every person
 * who does not notice the box gets no follow-up, and they wanted the
 * follow-up. The better arrangement — follow up on every enquiry carrying a
 * number, and keep a tick only for marketing — is a change at Tellix's end.
 * Raised with Bilal 2026-12-01.
 *
 * ⚠️ Never pre-tick it to recover those leads. A box already ticked is not a
 * consent, it is a default, and it would make the record worthless for the
 * one job it has.
 */

/**
 * Where the consent sits in the payload: `consents.enquiryContact`.
 *
 * Deliberately beside the quiz's `marketing` rather than inside it. See the
 * warning above before changing it, and tell Tellix if you do — this string
 * is the integration contract.
 */
export const CONTACT_CONSENT_KEY = "enquiryContact";

/**
 * Bumped whenever `CONTACT_CONSENT_LABEL` changes.
 *
 * Recorded against every submission that carries the consent, so a tick can
 * be shown to be a tick against the words that were actually on screen. A
 * consent with no record of its wording is not one you can rely on.
 *
 * Separate from quiz.ts's `CONSENT_VERSION`: different wording, different
 * meaning, changes independently.
 */
export const CONTACT_CONSENT_VERSION = "2026-12-01";

/** The checkbox's `name`, and the key the client sends. */
export const CONTACT_CONSENT_FIELD = "contact_consent";

/**
 * Names the clinic, both channels, and the purpose — and stops there. It
 * claims no permission beyond a reply about this enquiry, because none is
 * wanted and none would be honest.
 */
export const CONTACT_CONSENT_LABEL =
  "I'm happy for Horizon Health Care Partners to contact me about this enquiry by text message or phone call.";
