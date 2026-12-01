"use client";

/**
 * The optional enquiry-contact consent, shared by the contact and discharge
 * forms.
 *
 * One component for both, like PhoneField, so there is one such control on
 * the site rather than two that drift. Its wording, its key and the reasoning
 * behind both live in content/consent.ts — read that before changing the
 * sentence, and especially before assuming this is a marketing consent. It
 * is not.
 *
 * ─── UNCONTROLLED, UNLIKE THE QUIZ'S ───────────────────────────────────────
 *
 * The quiz holds its five consents in React state because it gates
 * submission on four of them. This one gates nothing: it is optional,
 * nothing reads it before submit, and both forms already read their other
 * fields off the form element on submit. So it is a plain uncontrolled
 * checkbox and the handler reads `checked` the same way it reads every other
 * value.
 *
 * `data-on` is the one piece of state, and it exists only so the row can show
 * the same filled style the quiz's rows show when ticked. It is cosmetic; the
 * checkbox is the source of truth either way.
 */

import { useId, useState } from "react";

import { cn } from "@/lib/utils";
import {
  CONTACT_CONSENT_FIELD,
  CONTACT_CONSENT_LABEL,
} from "@/content/consent";

const STYLES = `
/*
 * Layout, border and the ticked state come from the shared .hhcp-check-row
 * and .hhcp-check in globals.css — the same two the quiz consents use, so
 * the control a patient meets here is the control they met there.
 */
.hhcp-cc-row {
  font-size: 14px;
  line-height: 1.5;
  color: rgba(1, 49, 38, 0.85);
}

.hhcp-cc-row input {
  margin-top: 1px;
}

/*
 * Nothing here marks the field required, and nothing should. An asterisk, a
 * red rule or a "required" badge on an optional consent is how a reader comes
 * to believe their enquiry depends on it.
 */
`;

export function ContactConsent({ className }: { className?: string }) {
  const id = useId();
  const [on, setOn] = useState(false);

  return (
    <>
      <style>{STYLES}</style>
      <label
        className={cn("hhcp-check-row hhcp-cc-row font-dm-sans", className)}
        htmlFor={id}
        data-on={on}
      >
        <input
          id={id}
          className="hhcp-check"
          type="checkbox"
          name={CONTACT_CONSENT_FIELD}
          onChange={(event) => setOn(event.target.checked)}
        />
        <span>{CONTACT_CONSENT_LABEL}</span>
      </label>
    </>
  );
}
