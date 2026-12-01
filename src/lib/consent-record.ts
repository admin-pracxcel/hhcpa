/**
 * The enquiry-contact consent, in the shape every form on the site sends.
 *
 * The quiz has always sent `consents.<id>.{given,required,version,at}`, one
 * entry per consent. The contact and discharge forms send a single entry in
 * the same shape, so Tellix reads it the same way it reads the quiz's — the
 * only difference is the key.
 *
 * ⚠️ The key is `enquiryContact`, NOT `marketing`.
 *
 * Tellix currently keys follow-up on the quiz's `consents.marketing.given`.
 * It must key on `consents.enquiryContact.given` for these two forms, and
 * the two must not be merged. They mean different things: the quiz's is
 * permission to market, this is permission to reply about an enquiry. Put
 * them under one key and a campaign built later on the marketing flag will
 * send promotions to people who agreed only to a reply.
 *
 * `at` is stamped on the server. A consent record whose timestamp came from
 * the browser is a timestamp a browser can set.
 */

import {
  CONTACT_CONSENT_KEY,
  CONTACT_CONSENT_VERSION,
} from "@/content/consent";

export interface ConsentRecord {
  readonly given: boolean;
  readonly required: boolean;
  readonly version: string;
  readonly at: string;
}

/**
 * The flat flag n8n reads: `$('Contact').item.json.body.consent_sms`.
 *
 * Top level and a plain boolean, next to firstName rather than nested, which
 * is how Bilal asked for it on 2026-12-01 and how every other field a
 * workflow switches on is already shaped.
 *
 * ⚠️ It duplicates `consents.enquiryContact.given`, on purpose. The two do
 * different jobs and neither replaces the other:
 *
 *   consent_sms                    what n8n branches on
 *   consents.enquiryContact        the record — which wording, and when
 *
 * A bare true says somebody ticked something. It cannot say which sentence
 * was on screen or at what moment, and those are the two facts a consent has
 * to be able to produce later. Keep both, and keep them from drifting: they
 * come from one call below.
 *
 * ⚠️ Snake case, unlike every other field in these payloads. That is Bilal's
 * chosen name and it is now an integration contract — n8n is reading it by
 * this exact string, so renaming it to match house style breaks a live
 * workflow silently.
 */
export const SMS_CONSENT_WEBHOOK_FIELD = "consent_sms";

/**
 * Builds the `consents` block for a form whose only consent is the optional
 * enquiry-contact one.
 *
 * ⚠️ `given` is `=== true`, never truthy. This is the record of what somebody
 * agreed to, so a browser must not be able to bank a consent by sending the
 * string "true" — and the version comes from the constant here rather than
 * from the payload, so it cannot claim consent against wording that was
 * never on screen.
 */
export function contactConsentBlock(
  raw: unknown,
  at: Date,
): Record<string, ConsentRecord> {
  return {
    [CONTACT_CONSENT_KEY]: {
      given: smsConsentGiven(raw),
      /* Always false. A reply about an enquiry needs no tick in the first
         place — see content/consent.ts — so requiring one would block a
         person from a form for refusing something the law never asked of
         them. */
      required: false,
      version: CONTACT_CONSENT_VERSION,
      at: at.toISOString(),
    },
  };
}

/**
 * The one place the tick is read, so the flat flag and the record cannot
 * disagree.
 *
 * `=== true`, never truthy: this is the record of what somebody agreed to,
 * and a browser must not be able to bank a consent by sending the string
 * "true".
 */
export function smsConsentGiven(raw: unknown): boolean {
  return raw === true;
}
