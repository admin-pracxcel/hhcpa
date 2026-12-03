"use client";

/**
 * Site footer for https://www.horizonhealthcarepartners.com.au/
 *
 * Structure mirrors the source markup:
 *   footer                          — #013126, 45px block / 30px inline padding
 *     └─ .container                 — 1340px wrapper, 45px row-gap
 *          ├─ .top                  — logo with the social row under it, then
 *          │                          the newsletter on the right
 *          ├─ .divider
 *          ├─ nav .middle           — four equal menu columns
 *          ├─ .divider
 *          └─ .bottom               — copyright and the agency credit
 *
 * Client component purely so the newsletter form can `preventDefault()` — the
 * source posts to a CRM endpoint we do not clone, so the demo submit is inert.
 * Every hover is plain CSS.
 *
 * Two details are verbatim from the source and look like typos but are not:
 * the "SUPPORT LINKS" heading really is upper-case in the markup (the other
 * heading is "Pages"), and the copyright line really does carry a double space
 * after the © symbol — the JSX string literal keeps JSX from collapsing it.
 *
 * The email input deliberately carries no site font: the source leaves the UA
 * default control font in place, so the scoped rule restores a system stack
 * against the Tailwind preflight's `font: inherit` reset.
 */

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  LinkedInIcon,
  FacebookSquareIcon,
  InstagramIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
} from "../shared/icons";
import { visibleFooterColumns, FOOTER_CREDIT } from "@/content/footer";
import { CLINIC, SITE_DISCLAIMER, SOCIAL_PROFILES } from "@/content/clinic";
import { externalLinkProps } from "@/lib/external-link";
import { linkEmergencyNumbers } from "@/components/DisclaimerText";
import { useNewsletterSignup } from "@/components/useNewsletterSignup";
import { RecaptchaNotice } from "@/components/RecaptchaNotice";

const LOGO_SRC =
  "/images/logo-light-tagline.svg";

/**
 * Columns come from the route registry via `visibleFooterColumns()`, so a gated
 * page cannot appear here while being hidden from the sitemap. Column 1 is the
 * NAP block, rendered from CLINIC; column 5 is the newsletter form. Both carry
 * no links, so only columns 2 to 4 are mapped.
 */
const COLUMNS = visibleFooterColumns();
const LINK_COLUMNS = COLUMNS.filter((column) => column.links.length > 0);

interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly Icon: typeof LinkedInIcon;
}

/*
 * The URLs come from `SOCIAL_PROFILES` in content/clinic.ts, which the
 * JSON-LD `sameAs` array also reads. They were two separate lists until
 * 2026-10-29 — these three here and nothing in the schema — which is the
 * shape that lets a profile be renamed in one place and go stale in the
 * other.
 *
 * Only the icon stays local, because an icon component is not content.
 */
const ICONS: Record<string, typeof LinkedInIcon> = {
  LinkedIn: LinkedInIcon,
  Facebook: FacebookSquareIcon,
  Instagram: InstagramIcon,
};

const SOCIAL_LINKS: readonly SocialLink[] = SOCIAL_PROFILES.map((profile) => ({
  label: profile.label,
  href: profile.href,
  Icon: ICONS[profile.label] ?? LinkedInIcon,
}));

/**
 * LegitScript certification seal.
 *
 * Served from their CDN on purpose — a seal programme has to be able to
 * revoke a mark, which it cannot do if we copy the image into public/. Their
 * dimensions verbatim: the file is 292x316, four times the 73x79 they ask
 * for, so it is a retina asset and rendering it at their size is what keeps
 * it sharp. They explicitly ask that it not be scaled in CSS.
 *
 * `alt` and `title` are theirs, word for word, including the "www." that our
 * own canonical host does not use. It is their copy about their validation
 * page, not a claim about our address.
 */
const LEGITSCRIPT = {
  href: "https://www.legitscript.com/websites/?checker_keywords=horizonhealthcarepartners.com.au",
  src: "https://static.legitscript.com/seals/52299275.png",
  alt: "Verify Approval for www.horizonhealthcarepartners.com.au",
  title: "Verify LegitScript Approval for www.horizonhealthcarepartners.com.au",
  width: 73,
  height: 79,
} as const;

const CREDIT = "©  2026 by Horizon Health Care Partners. All Rights Reserved.";

/**
 * The footer carries the site-wide disclaimer again, as the clone's own
 * `.hhcp-ft-disclaimer` class always expected it to.
 *
 * It had been moved out to `(site)/layout.tsx`, where it rendered as a sibling
 * *after* `</footer>` — the one legally required block on the page, sitting
 * outside the landmark a screen reader calls the footer. It is back in the
 * footer's container, below the copyright row, behind the same hairline as
 * every other row.
 *
 * `SiteDisclaimer` still exists and is still needed: `/quiz/` and the 404 page
 * render outside this footer and mount it directly as a standalone band. Any
 * page that has this footer must not also mount that component, or the text
 * appears twice.
 */

const STYLES = `
.hhcp-ft {
  background-color: var(--hhcp-primary, #013126);
  padding: var(--hhcp-space-l, 45px) var(--hhcp-space-m, 30px);
}

.hhcp-ft-container {
  width: 1340px;
  max-width: 100%;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  row-gap: var(--hhcp-space-l, 45px);
}

/* --- Top row: logo / social --- */
/*
 * Requested rearrangement of the target's top row. It had the logo left and the
 * social icons hard right, with the newsletter dropped onto its own row below
 * the menus. The social icons now tuck under the logo — where they read as
 * belonging to it rather than floating alone at the far edge — and the
 * newsletter takes the space they vacated.
 */
.hhcp-ft-top {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--hhcp-space-l, 45px);
  flex-wrap: wrap;
}

.hhcp-ft-brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--hhcp-space-m, 30px);
}

.hhcp-ft-logo {
  display: block;
  /* Source: .footer-16__logo is 5.4rem (54px) tall while the img inside it is
     4.5rem (45px) — the link is deliberately taller than its image, and that
     9px is what sets the footer's top-row height. */
  height: 54px;
}

.hhcp-ft-logo img {
  height: 45px;
  width: auto;
  display: block;
}

.hhcp-ft-social {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--hhcp-space-m, 30px);
}

.hhcp-ft-social a {
  display: inline-flex;
  color: rgba(245, 255, 249, 0.6);
  transition: all 0.3s linear;
}

.hhcp-ft-social a:hover {
  color: var(--hhcp-accent, #f5fff9);
}

/*
 * The seal sits straight on the footer — no panel, no padding.
 *
 * It carries its own pure-white stroke around the hexagon, 4px in the 292x316
 * asset and so about 1px at the rendered size, on every edge. That outline is
 * what separates the navy artwork from whatever is behind it, which is why it
 * reads on this dark ground without help.
 *
 * It had a light chip behind it for one commit. That came from comparing the
 * fill colour (5, 29, 64) with the footer's #013126 and calling 1.17:1
 * invisible — the wrong measurement, because the edge is the thing doing the
 * work, not the fill. Bilal caught it.
 *
 * The image keeps its exact 73x79; they ask that it not be scaled.
 */
.hhcp-ft-seal {
  display: inline-flex;
  line-height: 0;
  transition: opacity 0.3s linear;
}

.hhcp-ft-seal:hover {
  opacity: 0.85;
}

.hhcp-ft-seal img {
  display: block;
  width: 73px;
  height: 79px;
}

/* --- Hairline, used above and below the menu block --- */
.hhcp-ft-divider {
  width: 100%;
  height: 1px;
  border-top: 1px solid rgba(245, 255, 249, 0.1);
}

/* --- Middle: two menu columns + newsletter --- */
/*
 * Four equal columns across the full width. It was a wrapping flex row with a
 * 268px cap on each column, which left 178px of dead space to the right of the
 * fourth — the columns stopped growing while the row kept going.
 */
.hhcp-ft-middle {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--hhcp-space-m, 30px);
}

@media (max-width: 991px) {
  .hhcp-ft-middle {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 478px) {
  .hhcp-ft-middle {
    grid-template-columns: 1fr;
  }
}

/* Column 1 — NAP block. */
.hhcp-ft-nap {
  display: flex;
  flex-direction: column;
  row-gap: 8px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--hhcp-action-light, #baf8d9);
  list-style: none;
}
/*
 * The three lines that carry a mark. align-items is flex-start rather than
 * center so the icon holds to the first line when the email wraps, which it
 * does in this column at the narrower widths.
 */
.hhcp-ft-nap-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.hhcp-ft-nap-icon {
  flex: none;
  /* Optically centred on a 21px line: (21 - 16) / 2, rounded down. */
  margin-top: 2px;
}

/*
 * The weekday and weekend hours, one line each. 2px holds them as a pair:
 * tighter than the 8px between NAP items, loose enough to read as two lines
 * rather than one that wrapped.
 */
.hhcp-ft-nap-hours {
  display: flex;
  flex-direction: column;
  row-gap: 2px;
}

.hhcp-ft-nap a {
  color: var(--hhcp-action-light, #baf8d9);
  transition: all 0.3s linear;
}
.hhcp-ft-nap a:hover { color: var(--hhcp-action, #58eda2); }

.hhcp-ft-news-blurb {
  font-size: 14px;
  line-height: 1.5;
  color: var(--hhcp-action-light, #baf8d9);
}

/* A grid track now sizes these; the flex basis and the 268px cap were what
   held them short of the container's right edge. */
.hhcp-ft-menu {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: var(--hhcp-space-s, 20px);
  width: auto;
  padding: 0;
}

.hhcp-ft-menu-heading {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.36px;
  color: var(--hhcp-accent, #f5fff9);
}

.hhcp-ft-menu-list {
  display: flex;
  flex-direction: column;
  gap: var(--hhcp-space-s, 20px);
  list-style: none;
  margin: 0;
  padding: 0;
}

.hhcp-ft-menu-list a {
  font-size: 16px;
  line-height: 24px;
  color: rgba(245, 255, 249, 0.8);
  transition: all 0.3s linear;
}

.hhcp-ft-menu-list a:hover {
  color: var(--hhcp-accent, #f5fff9);
}

/* --- Newsletter column --- */
.hhcp-ft-news {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 460px;
  max-width: 100%;
  flex-shrink: 1;
  gap: var(--hhcp-space-m, 30px);
}

.hhcp-ft-news-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
}

.hhcp-ft-news-heading {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0;
  color: var(--hhcp-accent, #f5fff9);
}

.hhcp-ft-form {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 15px;
  width: 100%;
}

/* The source leaves the UA control font here — no DM Sans, no Roboto Mono.
   Tailwind preflight forces font: inherit, so restore a system stack. */
.hhcp-ft-input {
  flex: 1;
  padding: 13px;
  border: 1px solid rgba(245, 255, 249, 0.2);
  border-radius: 33.75px;
  background-color: var(--hhcp-primary, #013126);
  color: var(--hhcp-accent, #f5fff9);
  font-size: 16px;
  font-family: system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  letter-spacing: normal;
}

.hhcp-ft-input::placeholder {
  color: rgba(245, 255, 249, 0.2);
}

.hhcp-ft-submit {
  padding: 12.8px 20px;
  border-radius: 800px;
  background-color: var(--hhcp-action, #58eda2);
  color: var(--hhcp-primary, #013126);
  border: none;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.36px;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.3s linear;
}

.hhcp-ft-submit:hover {
  background-color: #0c7340;
  color: #baf8d9;
}

/*
 * Off-screen rather than display:none — a bot reading the DOM fills what it
 * can see in the markup, and a hidden input is the obvious tell.
 */
.hhcp-ft-trap {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.hhcp-ft-news-status {
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--hhcp-action-light, #baf8d9);
  /* Reserves its line so the terms below do not jump when a message lands. */
  min-height: 21px;
}

.hhcp-ft-terms {
  font-size: 10px;
  line-height: 15px;
  color: rgba(245, 255, 249, 0.8);
}

.hhcp-ft-terms a {
  color: var(--hhcp-accent, #f5fff9);
  text-decoration: none;
}

.hhcp-ft-contact {
  display: flex;
  flex-direction: row;
  gap: var(--hhcp-space-m, 30px);
  list-style: none;
  padding: 0;
  margin: 0;
}

.hhcp-ft-contact li {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.hhcp-ft-contact-label {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.36px;
  color: rgba(245, 255, 249, 0.8);
}

.hhcp-ft-contact-value {
  font-size: 16px;
  letter-spacing: -0.6px;
  color: var(--hhcp-accent, #f5fff9);
}

/* --- Bottom: credit / legal / disclaimer --- */
.hhcp-ft-bottom {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  row-gap: var(--hhcp-space-l, 45px);
  column-gap: var(--hhcp-space-m, 30px);
}

.hhcp-ft-byline {
  font-size: 14px;
  line-height: 1.5;
  color: rgba(245, 255, 249, 0.6);
}

.hhcp-ft-byline a {
  color: var(--hhcp-accent, #f5fff9);
  text-decoration: none;
  transition: color 0.3s linear;
}

.hhcp-ft-byline a:hover {
  color: var(--hhcp-action, #58eda2);
}

.hhcp-ft-bottom-row {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  row-gap: var(--hhcp-space-s, 20px);
  column-gap: var(--hhcp-space-m, 30px);
  width: 100%;
  flex-wrap: wrap;
}

.hhcp-ft-credit {
  font-size: 16px;
  color: rgba(245, 255, 249, 0.8);
}

.hhcp-ft-legal {
  display: flex;
  flex-direction: row;
  gap: 13.5068px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.hhcp-ft-legal a {
  font-size: 16px;
  color: var(--hhcp-accent, #f5fff9);
  letter-spacing: -0.6px;
}

/*
 * The clone footer always had this class; the slot it belonged to was the one
 * the disclaimer was supposed to sit in. It went to the site layout instead
 * and rendered outside the closing footer tag for months, which is why adding
 * a second rule for it earlier in this file did nothing: that one is later
 * and won the cascade.
 *
 * Bold and full opacity, which her 9 September reply asked for. Everything
 * else in this footer is 80% white; the one legally required block is the one
 * that should not be.
 */
.hhcp-ft-disclaimer {
  /*
   * No margin: the container is a flex column with a 45px row-gap, so a
   * margin here would stack on top of it and set this row further from its
   * hairline than every other row in the footer.
   */
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--hhcp-accent, #f5fff9);
  max-width: 100%;
  text-align: start;
}

@media (max-width: 991px) {
  .hhcp-ft-middle {
    flex-wrap: wrap;
  }

  .hhcp-ft-news {
    width: 100%;
  }
}

@media (max-width: 767px) {
  .hhcp-ft-top {
    flex-direction: column;
  }

  .hhcp-ft-news {
    width: 100%;
    max-width: 100%;
  }

  .hhcp-ft-form {
    flex-direction: column;
  }
}

@media (max-width: 478px) {
  .hhcp-ft-middle {
    row-gap: var(--hhcp-space-xl, 67.5px);
  }

  .hhcp-ft-menu {
    max-width: 100%;
  }
}
`;

interface SiteFooterProps {
  className?: string;
}

export function SiteFooter({ className }: SiteFooterProps) {
  const news = useNewsletterSignup("footer");

  return (
    <footer className={cn("hhcp-ft", className)}>
      <style>{STYLES}</style>
      <div className="hhcp-ft-container">
        <div className="hhcp-ft-top">
          <div className="hhcp-ft-brand">
            <Link className="hhcp-ft-logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_SRC} alt="HHCPA" />
            </Link>

            <div className="hhcp-ft-social">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  {...externalLinkProps(href)}
                >
                  <Icon />
                </a>
              ))}
            </div>

            {/*
              LegitScript's seal, below the social row. Their markup, their
              image, their dimensions — see the note on `.hhcp-ft-seal`.
            */}
            <a
              className="hhcp-ft-seal"
              href={LEGITSCRIPT.href}
              title={LEGITSCRIPT.title}
              {...externalLinkProps(LEGITSCRIPT.href)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LEGITSCRIPT.src}
                alt={LEGITSCRIPT.alt}
                width={LEGITSCRIPT.width}
                height={LEGITSCRIPT.height}
                loading="lazy"
              />
            </a>
          </div>

        <div className="hhcp-ft-news">
          <div className="hhcp-ft-news-inner">
            <span className="hhcp-ft-news-heading font-roboto-mono">
              Newsletter
            </span>
            <p className="hhcp-ft-news-blurb font-dm-sans">
              Email sign-up for occasional health guidance.
            </p>

            <form
              className="hhcp-ft-form"
              onSubmit={news.onSubmit}
              onFocus={news.onFocus}
            >
              <input
                className="hhcp-ft-input"
                type="email"
                name="email"
                placeholder="Enter your email"
                aria-label="Enter your email"
                value={news.email}
                onChange={(event) => news.setEmail(event.target.value)}
                disabled={news.status === "sending"}
              />
              {/* Honeypot: off-screen, unlabelled, and never focusable. */}
              <input
                className="hhcp-ft-trap"
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button
                className="hhcp-ft-submit font-roboto-mono"
                type="submit"
                disabled={news.status === "sending"}
              >
                {news.status === "sending" ? "Sending" : "Register"}
              </button>
            </form>

            {/*
              One live region for both outcomes, so a screen reader hears the
              result without the message moving around. It sits above the terms
              line rather than replacing the form: the form stays on the page
              after a signup, because nothing stops someone adding a second
              address.
            */}
            <p className="hhcp-ft-news-status" role="status" aria-live="polite">
              {news.status === "done" && "Thanks — you are on the list."}
              {news.status === "error" && news.problem}
            </p>

            {/*
              A <div>, not a <p>.

              `RecaptchaNotice` renders a <p> of its own, and a <p> inside a
              <p> is invalid HTML. The browser silently closes the outer one
              and hoists the notice out, so the DOM it builds does not match
              the one the server sent — which threw a hydration error on every
              page of the site, this being the footer. React then discarded and
              re-rendered the whole tree on each load.

              The notice is a <p> in its own right in the five other places it
              appears, all of them siblings of a <form>, so the component is
              correct and the nesting here was the bug. `.hhcp-ft-terms` is
              styled by class and carries margin: 0 either way, so this changes
              nothing visually.
            */}
            <div className="hhcp-ft-terms">
              {"By clicking Register, you acknowledge that you have read and accepted our "}
              <a href="/terms-and-conditions/">Terms and Conditions</a>.
              {" "}
              <RecaptchaNotice className="hhcp-ft-recaptcha" />
            </div>
          </div>

        </div>
        </div>

        <div className="hhcp-ft-divider" />

        <nav className="hhcp-ft-middle">
          {/* Column 1 — the NAP block. Sitemap §4. */}
          <div className="hhcp-ft-menu">
            <span className="hhcp-ft-menu-heading font-roboto-mono">
              {CLINIC.name}
            </span>
            {/*
              Rewritten 2026-09-14 to Bilal's copy and order: the blurb, then
              the three contact lines with their marks, then the entity and
              the ABN on separate lines.

              The entity moved from second to last. It is a legal
              identification line, not a selling line, and it was sitting
              above the phone number.

              The marks are decorative — every line reads without them, and
              the phone and email are already links — so they carry
              aria-hidden and the list keeps its own semantics.
            */}
            <ul className="hhcp-ft-nap font-dm-sans">
              <li>
                Telehealth consultations with AHPRA-registered healthcare
                practitioners, Australia-wide.
              </li>
              <li className="hhcp-ft-nap-row">
                <PhoneIcon className="hhcp-ft-nap-icon" />
                <a href={CLINIC.phoneHref}>{CLINIC.phone}</a>
              </li>
              <li className="hhcp-ft-nap-row">
                <MailIcon className="hhcp-ft-nap-icon" />
                <a href={CLINIC.emailHref}>{CLINIC.email}</a>
              </li>
              <li className="hhcp-ft-nap-row">
                <ClockIcon className="hhcp-ft-nap-icon" />
                {/* One mark for both lines: the hours are one fact. */}
                <span className="hhcp-ft-nap-hours">
                  {CLINIC.hoursDisplay.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </li>
              <li>{CLINIC.legalName}</li>
              <li>ABN {CLINIC.abn}</li>
            </ul>
          </div>

          {LINK_COLUMNS.map((column) => (
            <div key={column.title} className="hhcp-ft-menu">
              <span className="hhcp-ft-menu-heading font-roboto-mono">
                {column.title}
              </span>
              <ul className="hhcp-ft-menu-list">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      className="font-dm-sans"
                      href={link.href}
                      {...externalLinkProps(link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </nav>

        <div className="hhcp-ft-divider" />

        <div className="hhcp-ft-bottom">
          <div className="hhcp-ft-bottom-row">
            <small className="hhcp-ft-credit">{CREDIT}</small>

            <small className="hhcp-ft-byline font-dm-sans">
              {FOOTER_CREDIT.before}
              <a
                href={FOOTER_CREDIT.href}
                rel={FOOTER_CREDIT.rel}
                target={FOOTER_CREDIT.target}
              >
                {FOOTER_CREDIT.label}
              </a>
            </small>
          </div>
        </div>

        {/*
          The site-wide disclaimer.

          It rendered from `(site)/layout.tsx` as a sibling after `</footer>`,
          which put the one legally required block on the page outside the
          landmark a screen reader calls the footer. Moving it in is right;
          the first attempt then dropped it in as its own full-bleed band,
          which inside the footer read as a darker slab with its own edges,
          its own gutters and text that lined up with nothing above it.

          It belongs in the footer's own container, below the copyright row
          and behind the same hairline every other row uses — so it is part of
          the footer rather than a thing parked at the bottom of it.
        */}
        <div className="hhcp-ft-divider" />
        <p className="hhcp-ft-disclaimer font-dm-sans">
          {linkEmergencyNumbers(SITE_DISCLAIMER)}
        </p>
      </div>
    </footer>
  );
}
