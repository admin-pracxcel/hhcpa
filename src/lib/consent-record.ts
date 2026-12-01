/**
 * The marketing consent, in the shape every form on the site sends.
 *
 * The quiz has always sent `consents.<id>.{given,required,version,at}`, one
 * entry per consent, and Tellix's automation reads `consents.marketing.given`
 * off it. The contact and discharge forms send a single entry under the same
 * key in the same shape, so that automation needs no change to see them —
 * which is exactly what Haad asked for on 2026-12-01: "that form would need
 * the same tick as the quiz".
 *
 * ⚠️ Same key, different wording. The quiz's `marketing` consent covers
 * messages only; this one names calls as well. `version` is what tells them
 * apart in the record, which is the whole reason a consent is stored with the
 * version of the words it was given against. Do not assume a `marketing`
 * entry means the same sentence on every form.
 *
 * `at` is stamped on the server. A consent record whose timestamp came from
 * the browser is a timestamp a browser can set.
 */

import { MARKETING_CONSENT_VERSION } from "@/content/consent";

export interface ConsentRecord {
  readonly given: boolean;
  readonly required: boolean;
  readonly version: string;
  readonly at: string;
}

/**
 * Builds the `consents` block for a form whose only consent is the optional
 * marketing one.
 *
 * ⚠️ `given` is `=== true`, never truthy. This is the record of what somebody
 * agreed to, so a browser must not be able to bank a consent by sending the
 * string "true" — and the version comes from the constant here rather than
 * from the payload, so it cannot claim consent against wording that was never
 * on screen.
 */
export function marketingConsentBlock(
  raw: unknown,
  at: Date,
): { readonly marketing: ConsentRecord } {
  return {
    marketing: {
      given: raw === true,
      /* Always false. If this is ever required on any form, the consent it
         records stops being freely given and stops being worth anything. */
      required: false,
      version: MARKETING_CONSENT_VERSION,
      at: at.toISOString(),
    },
  };
}
