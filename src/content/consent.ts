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
 * ⚠️ The suffix is not decoration. "2026-12-01" shipped to production with
 * the sentence opening "I'm happy for", and the opener changed to
 * "I consent to" the same day. The scope never moved — same channel, same
 * purpose — but a submission may already have been recorded against the
 * first wording, and the field is worthless if two sentences share a
 * version. A same-day change after release gets a suffix; a later one gets
 * its own date.
 *
 * (Two earlier drafts never reached production and left no record, which is
 * why they did not need one.)
 *
 * Separate from quiz.ts's `CONSENT_VERSION`: different wording, different
 * meaning, changes independently.
 */
export const CONTACT_CONSENT_VERSION = "2026-12-01.2";

/** The checkbox's `name`, and the key the client sends. */
export const CONTACT_CONSENT_FIELD = "contact_consent";

/**
 * Names the clinic, the channel and the purpose — and stops there. It claims
 * no permission beyond a text about this enquiry, because none is wanted and
 * none would be honest.
 *
 * Opens "I consent to", matching every consent in QUIZ_CONSENTS, so a
 * patient meeting a tick box on this site reads the same verb each time.
 *
 * ⚠️ SMS only. An earlier draft read "by text message or phone call"; both
 * Haad and Ranjeeta asked for SMS, so the call came out. Nothing is lost by
 * that — ringing someone back about the enquiry they just sent is not
 * telemarketing and never needed a tick. If calls are ever automated to
 * people who have NOT enquired, that is a marketing consent and a separate
 * sentence, not a word added to this one.
 */
export const CONTACT_CONSENT_LABEL =
  "I consent to Horizon Health Care Partners contacting me about this enquiry by text message.";
