import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import { SITE_INDEXABLE } from "@/lib/indexable";
import { SITE_URL, buildSiteGraph } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

// The exact woff2 files the target serves — DM Sans 400/500, Roboto Mono 500.
const dmSans = localFont({
  variable: "--font-dm-sans-local",
  display: "swap",
  src: [
    { path: "./fonts/DMSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/DMSans-Medium.woff2", weight: "500", style: "normal" },
  ],
});

const robotoMono = localFont({
  variable: "--font-roboto-mono-local",
  display: "swap",
  src: [{ path: "./fonts/RobotoMono-Medium.woff2", weight: "500", style: "normal" }],
});

export const metadata: Metadata = {
  /*
   * Resolves every page's relative `alternates.canonical` to an absolute URL
   * on the canonical origin. Without it Next emits the canonical exactly as
   * written — `<link rel="canonical" href="/pricing/">` — which is legal but
   * leaves the host to be inferred, so `www` and apex each declare themselves
   * canonical and the 308 between them is the only thing saying otherwise.
   */
  metadataBase: new URL(SITE_URL),
  /*
   * Every page on a non-indexable deployment carries noindex, from here, so no
   * page can be missed. Pages that set their own robots — the thank-you pages,
   * the 404, the archived clone — override this and are noindex either way.
   *
   * Spread rather than a conditional property so that on production the key is
   * absent entirely and pages default to indexable.
   */
  ...(SITE_INDEXABLE ? {} : { robots: { index: false, follow: false } }),
  title: "Telehealth Australia | AHPRA-Registered Practitioners",
  description:
    "Access AHPRA-registered practitioners online. Book telehealth consultations. Professional healthcare from home across Australia.",
  openGraph: {
    title: "Telehealth Australia | AHPRA-Registered Practitioners",
    description:
      "Access AHPRA-registered practitioners online. Book telehealth consultations. Professional healthcare from home across Australia.",
    url: SITE_URL,
    siteName: "Horizon Health Care Partners",
    locale: "en_AU",
    type: "website",
    /*
     * No og:image existed on any page until 2026-10-29, so every share to
     * Facebook, LinkedIn, WhatsApp or Slack rendered as a bare text link —
     * on a site whose Business Profile programme drives social sharing.
     *
     * ⚠️ PNG, not the WebP the source file is. LinkedIn does not reliably
     * render a WebP og:image and LinkedIn is one of this clinic's own
     * channels — it is in the `sameAs` array. Shipping WebP here would
     * reproduce the exact blank-share this property exists to fix. The WebP
     * stays in public/images as the source; the PNG is generated from it.
     *
     * Dimensions are declared because several scrapers will not fetch an
     * image to measure it and skip anything unmeasured.
     */
    images: [
      {
        url: `${SITE_URL}/images/hhcpa-og-image.png`,
        width: 1200,
        height: 630,
        alt: "Horizon Health Care Partners — online telehealth across Australia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Telehealth Australia | AHPRA-Registered Practitioners",
    description:
      "Access AHPRA-registered practitioners online. Book telehealth consultations. Professional healthcare from home across Australia.",
    images: [`${SITE_URL}/images/hhcpa-og-image.png`],
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32" },
      { url: "/icons/favicon-192x192.png", sizes: "192x192" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

/**
 * Google Tag Manager — container GTM-5JFZMNLQ, Ranjeeta's.
 *
 * A container rather than any tag hardcoded here, so what fires is
 * configuration she can change or kill without a deploy. Nothing in this
 * repository decides what loads inside it.
 *
 * `afterInteractive` is GTM's own recommendation for the snippet and the
 * Next default. It is the equivalent of "as high in the head as possible"
 * without the container's download sitting in front of first paint, which on
 * a site measured to the pixel against a live original is not a trade worth
 * making. `beforeInteractive` would load it ahead of our own code and is for
 * scripts the page cannot render without.
 *
 * ─── ⚠️ THIS IS A HEALTH SITE ──────────────────────────────────────────────
 *
 * On a telehealth site the URL is itself the data: `/online-doctor/mental-
 * health/`, `/womens-health/menopause/` and the quiz routes each say what an
 * identifiable visitor is seeking care for. Health information is *sensitive
 * information* under the Privacy Act — APP 3 wants consent to collect it, and
 * APP 8 makes sending it to a US ad platform a cross-border disclosure.
 *
 * So what goes in the container is a clinical decision, not a marketing one:
 *
 *   - An advertising pixel must not fire on `/quiz/`, `/quiz-book/` or
 *     `/quiz-thank-you/` at all. Those three are a patient mid-consultation.
 *   - On condition and service pages it needs Ranjeeta's written approval,
 *     page by page, the same rule as the page copy (Service Agreement 6.2(b)).
 *   - `BookingPanel` pushes a `checkout_start` event carrying `service`. That
 *     is a condition inference about a named person at the moment they pay.
 *     It exists for Ranjeeta's own conversion reporting. Do not forward it to
 *     an ad platform, and if that is ever wanted, drop the `service` field
 *     first.
 */
const GTM_ID = "GTM-5JFZMNLQ";

/**
 * Tellix web chat — Haad's widget, Ranjeeta's client id. Confirmed by her and
 * added on Bilal's instruction, 2026-12-08.
 *
 * ⚠️ The src is NOT the URL that was handed over. That one was a Gmail link
 * wrapper — `google.com/url?q=…&source=gmail&ust=1796792701764000` — which
 * serves an HTML interstitial, not JavaScript, and carries a timestamp that
 * expires. Copying it in verbatim would have shipped a chat that never loads.
 * This is the URL it pointed at, and the widget's own header documents this
 * exact embed: src plus `data-client`.
 *
 * `lazyOnload` rather than GTM's `afterInteractive`: 106KB that draws a
 * launcher in the corner is not wanted in front of anything the visitor came
 * to read. Nothing on the page depends on it.
 *
 * Two things about this widget are worth knowing before changing anything:
 *
 *   - It asks `GET /chat/available` before it draws a launcher, so whether a
 *     bubble appears at all is Ranjeeta's switch at Tellix, not this line.
 *   - Its UI lives in a shadow root with an `all: initial` host reset, so it
 *     cannot inherit or break this site's CSS. The only way it can collide
 *     with the page is positionally — it is fixed bottom-right, which is
 *     where the mobile CTA bar also lives.
 *
 * ─── ⚠️ THIS IS A HEALTH SITE ──────────────────────────────────────────────
 *
 * The same rule as the container above, for the same reason: on this site a
 * URL is a condition. `/mens-health/erectile-dysfunction/` says what the
 * person typing into that chat box is seeking care for.
 *
 * As shipped the widget sends no page context — it holds `leadCookies: null`
 * until the server names cookies to read, and sends nothing without it. If
 * "lead context" is ever switched on for this client, `page_url` and the
 * named cookies go to Tellix with every message. That is a disclosure of
 * health information and it is Ranjeeta's call to make knowingly, not a
 * setting to discover later.
 */
const TELLIX_WIDGET_SRC = "https://api.tellixai.com/widget.js";
const TELLIX_CLIENT_ID = "89131950-b2c7-40c2-8a46-c54b57a86c77";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${dmSans.variable} ${robotoMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* GTM's own noscript fallback, first thing in the body as it asks. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="gtm-base" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/*
          The site-wide entity graph, emitted once here so every page carries
          it — including /quiz/, which is outside the (site) group and had no
          organisation markup at all until 2026-10-29.

          Per-page nodes reference these by @id rather than repeating them.
        */}
        <JsonLd data={buildSiteGraph()} />
        {children}
        {/* Last: an overlay on top of the page, not part of it. */}
        <Script
          id="tellix-chat"
          src={TELLIX_WIDGET_SRC}
          data-client={TELLIX_CLIENT_ID}
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
