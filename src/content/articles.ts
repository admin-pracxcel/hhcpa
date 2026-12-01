/**
 * Knowledge hub articles.
 *
 * Migrated from the client's existing site, which the content document asks
 * for: "Existing articles on the current site (weight-loss maintenance, sleep
 * and chronic pain) are strong and should be migrated, refreshed, and pointed
 * at the relevant money page." The body copy is theirs, transcribed from the
 * live pages rather than rewritten.
 *
 * ─── ADDING AN ARTICLE ─────────────────────────────────────────────────────
 *
 * Publish what the supplied document says and nothing else. The markdown
 * carries its own slug, meta title, meta description, excerpt and image
 * filenames in a block at the end; use those rather than writing new ones.
 *
 * ⚠️ The order of this array IS the display order. `articleCards` slices
 * from the front for the homepage teaser, and the index renders it as it
 * stands — nothing sorts by date. Three articles now share 2026-12-01, so
 * for those the array is the only thing deciding which reads as newest.
 *
 * ⚠️ Those three each needed a new block shape: `callout.items` for a panel
 * that is a list, `callout.footer` for a line after that list, and
 * `checklist` for a list written with checkbox syntax. Three extensions in
 * three documents means the block kinds lag what these documents actually
 * use. Before publishing the next one, read its markdown for structures
 * nothing here renders yet, rather than discovering them mid-transcription
 * and flattening one to fit.
 *
 * ⚠️ These documents embed their images as base64 on single lines hundreds
 * of thousands of characters long. If you strip those by line length to read
 * the prose, use a threshold well above any real sentence, or filter on the
 * "[imageN]: <data:image" prefix instead — one of them carries a 530-char
 * FAQ answer that a 500-char cut-off silently removes.
 *
 * ⚠️ `moneyPage` is OPTIONAL and should be left out unless it is asked for.
 *
 * It renders a standing callout after the opening — "Considering your
 * options? Read about X, or start with the free pre-screening quiz" — in
 * wording this file owns, not the article's. The two migrated articles have
 * one because the content document required each article to link its money
 * page inside the first two paragraphs, and a callout was the only way to
 * meet that without editing sentences that had not been re-approved.
 *
 * Articles supplied since are published as written. Bilal's instruction,
 * 2026-10-29: keep it on the two that had it, and do not add it to new
 * articles unless he says so. Setting it silently puts copy nobody wrote
 * into the top of someone's article.
 *
 * Publication dates were carried across from her previous site and confirmed
 * by Ranjeeta on 2026-10-29 as unchanged, which is why they are now published
 * as machine-readable ISO rather than held back. They are identical because
 * the articles were migrated together.
 *
 * ⚠️ Read times are still estimates from the word count, not measured.
 *
 * The document also flags a decision for Ranjeeta: which existing articles to
 * migrate and which to retire, and any topics she wants covered. The launch
 * cluster of twelve new titles lives in the Sitemap & SEO Blueprint and is not
 * built here.
 */

import type { BlogPost } from "@/components/sites/www-horizonhealthcarepartners-com-au-b25b358e/root-8a5edab2/BlogSection";

const IMAGE_BASE =
  "/images/";

/**
 * A link inside body copy, matched by the exact phrase it wraps.
 *
 * The phrase rather than an offset or a marker in the string, so the copy
 * stays readable as copy and a link cannot silently land in the middle of a
 * word when a sentence is edited. If the phrase is no longer present the link
 * is dropped rather than misplaced, and `article-links.test.ts` fails on it.
 *
 * Internal hrefs are site-relative. External ones are written in full and
 * `externalLinkProps` decides the tab and rel from the host, so no author has
 * to remember the rule.
 */
export interface ArticleLink {
  readonly text: string;
  readonly href: string;
}

export type ArticleBlock =
  | { readonly kind: "h2"; readonly text: string }
  | { readonly kind: "h3"; readonly text: string }
  | {
      readonly kind: "p";
      readonly text: string;
      readonly links?: readonly ArticleLink[];
    }
  | {
      readonly kind: "ul";
      readonly items: readonly string[];
      readonly links?: readonly ArticleLink[];
    }
  /** An ordered list, for steps where the order is the point. */
  | {
      readonly kind: "ol";
      readonly items: readonly string[];
      readonly links?: readonly ArticleLink[];
    }
  /**
   * A list the reader works through rather than reads — the low testosterone
   * article's "before you see a practitioner" list, written in the source
   * with markdown checkbox syntax.
   *
   * Drawn with an empty square rather than a disc, and deliberately NOT an
   * interactive input. A real checkbox in a static article invites a reader
   * to tick six boxes and then loses every one of them on the next
   * navigation, which is worse than never offering it. If this should ever
   * be fillable it needs somewhere to persist, which is a different feature.
   */
  | {
      readonly kind: "checklist";
      readonly items: readonly string[];
      readonly links?: readonly ArticleLink[];
    }
  /**
   * A pull-out panel. The source documents use a blockquote for two distinct
   * jobs — a "quick answer" summary at the top and a support-numbers panel
   * near the end — and both read as asides rather than quotations.
   *
   * `items` is for the third job, which arrived with the ED and heart health
   * article: a blockquote whose body is a bulleted list rather than a
   * sentence. That one lists the symptoms that mean calling 000, and a reader
   * scanning a panel for "chest pain" has to be able to find it as a line of
   * its own. Flattening four emergency symptoms into a run-on sentence to fit
   * the shape of the type would be the type deciding the clinical content.
   *
   * ⚠️ `text` is therefore optional, because that panel has none — its source
   * is a bold lead-in and four bullets, nothing else. Supply `text`, `items`
   * or both; a callout with neither renders as a bold line in a bordered box
   * with nothing in it, which a typecheck cannot see and
   * `article-links.test.ts` fails on instead.
   *
   * `footer` is a line that follows the list. The anxiety article's red-flag
   * panel ends "Call 000 and ask for an ambulance", and the order is the
   * point: the symptoms first, then what to do about them. Folding that into
   * `text` would print the instruction before the reader knows what it is
   * for.
   */
  | {
      readonly kind: "callout";
      readonly title: string;
      readonly text?: string;
      readonly items?: readonly string[];
      readonly footer?: string;
      readonly links?: readonly ArticleLink[];
    }
  /** A body image. The hero is separate; these sit between sections. */
  | {
      readonly kind: "image";
      readonly src: string;
      readonly alt: string;
    }
  /**
   * An FAQ block, rendered with the site's accordion.
   *
   * The questions were h3/p pairs when this article was first published,
   * which read as a wall of text at the foot of a long page. The accordion is
   * the same component the service pages and /faqs/ use, so a reader meets
   * one FAQ pattern across the site.
   */
  | {
      readonly kind: "faq";
      readonly items: readonly {
        readonly q: string;
        readonly a: string;
      }[];
    }
  /**
   * A simple data table with a header row.
   *
   * Rendered inside its own horizontally scrollable container, because a
   * three-column table does not fit a 360px phone and the page body must
   * never scroll sideways.
   */
  | {
      readonly kind: "table";
      readonly head: readonly string[];
      readonly rows: readonly (readonly string[])[];
    }
  /**
   * The closing disclaimer. Its own kind rather than another paragraph because
   * the live template sets it apart three ways at once — a rule above it, 13px
   * rather than body size, and italic — and because what it is matters: it is
   * the line that says this article is not medical advice.
   */
  | { readonly kind: "note"; readonly text: string };

export interface Article {
  readonly slug: string;
  /**
   * The headline, as the document's H1 writes it.
   *
   * This is what a reader sees at the top of the article, on the card and in
   * the breadcrumb. It is NOT the meta title.
   */
  readonly title: string;
  /**
   * The <title> tag, as the document's "Meta title" line writes it.
   *
   * ⚠️ A separate field because the two do different jobs and the supplied
   * documents write them separately. The H1 is a headline for a reader; the
   * meta title is written for a search result, usually shorter and carrying
   * the query rather than the phrasing.
   *
   * Collapsed into one field when the first two articles were published on
   * 2026-10-29, which put the meta title on the page as the H1 — so readers
   * got "Why Weight Comes Back After Dieting: What Research Shows" where the
   * document said "Why Weight Comes Back After a Diet, and What Changes the
   * Pattern". Optional, and absent falls back to the headline, which is the
   * right default for an article whose document gives only one.
   */
  readonly metaTitle?: string;
  readonly description: string;
  readonly topic: string;
  /**
   * ISO 8601, date only.
   *
   * Stored in the form schema.org takes and formatted for display, rather
   * than stored for display and parsed for schema. It was "26 Jan 2026"
   * until 2026-10-29, which schema.org cannot read — Google silently ignored
   * every publication date on the site.
   *
   * Date, not date-time. Ranjeeta confirmed the day these were published on
   * her previous site; she did not give a time, and inventing one would make
   * a precise claim nobody made.
   */
  readonly date: string;
  /**
   * ISO 8601, date only. Set when an article's content is substantively
   * revised, not when a typo is fixed.
   *
   * Optional, and absent means unrevised — the Article node then reports
   * `dateModified` equal to `datePublished`, which is true and is what
   * Google expects rather than a missing property.
   */
  readonly dateModified?: string;
  readonly readTime: string;
  readonly image: string;
  readonly imageAlt: string;
  /**
   * The service page this article points at, shown as a callout after the
   * opening paragraphs.
   *
   * Optional. The two migrated articles carry one because the content
   * document required each article to link its money page in the opening.
   * Articles supplied since are published as written, so this is set only
   * when it is asked for.
   */
  readonly moneyPage?: { readonly label: string; readonly href: string };
  readonly blocks: readonly ArticleBlock[];
}

export const ARTICLES: readonly Article[] = [
  {
    /*
     * Published 2026-12-01 from the supplied markdown. Slug, meta title, meta
     * description and the three image filenames with their alt text are the
     * document's own.
     *
     * No `moneyPage`: not asked for. The article links
     * /mens-health/low-testosterone/ from its own copy, where the document
     * put it.
     *
     * ⚠️ The highest-risk title on the site, and clean. Low testosterone is
     * a condition and may be named — see the header of
     * `restricted-terms.test.ts` — and this article stops at assessment:
     * symptoms, what else explains them, and how a blood test is read. It
     * names no treatment of any kind, not even a category. Step 5 of the
     * assessment list says only "your practitioner explains the options".
     * Keep it that way. A sentence naming what follows a diagnosis is the
     * one edit that would turn this from an explainer into an advertisement
     * for a prescription medicine.
     *
     * ⚠️ Two emergency panels rather than one. The source is a single
     * blockquote holding "See a doctor soon if you notice" and "Get help
     * straight away if you have" back to back. They are different urgencies
     * and one box would flatten that, so they are two, with the crisis
     * numbers on the second where they belong.
     */
    slug: "low-testosterone-symptoms",
    title:
      "Low Testosterone Symptoms: What They Feel Like, and What Else They Could Be",
    metaTitle: "Low Testosterone Symptoms Explained | Horizon Health",
    description:
      "Fatigue, low mood and low libido have many causes. Understand low testosterone symptoms and what a proper assessment involves.",
    topic: "Men's health",
    date: "2026-12-01",
    readTime: "8 min read",
    image: `${IMAGE_BASE}low-testosterone-symptoms-hero.webp`,
    imageAlt: "Two closed books, a mug of tea and a glass of water on timber",
    blocks: [
      {
        kind: "p",
        text: "You have felt flat for months. Your energy is low, your drive has dipped, and your focus is not what it was. It is natural to wonder about low testosterone symptoms, especially when hormones keep turning up in your social media feed.",
      },
      {
        kind: "p",
        text: "This article explains what low testosterone can feel like and why so many other things look the same. It also covers how a blood test and a proper consultation help sort out the cause.",
      },
      {
        kind: "callout",
        title: "Quick answer:",
        text: "Low testosterone symptoms can include low sex drive, tiredness, low mood and loss of muscle. These symptoms are common and have many other causes. In Australia, a diagnosis needs consistent symptoms plus repeatedly low blood results. (Source: RACGP, Australian Family Physician, 2014; Hormones Australia, 2026)",
      },
      { kind: "h2", text: "What does testosterone do in your body?" },
      {
        kind: "p",
        text: "Testosterone is the main male sex hormone. As healthdirect's testosterone overview explains, it supports sex drive, mood, muscle and bone strength, and sperm production. (Source: healthdirect Australia, 2024)",
        links: [
          {
            text: "healthdirect's testosterone overview",
            href: "https://www.healthdirect.gov.au/anatomy/hormones/testosterone",
          },
        ],
      },
      {
        kind: "p",
        text: "Your testes make most of it, and your brain controls how much. A gland at the base of the brain, the pituitary, signals the testes to produce it. When that signalling or the testes themselves are not working properly, levels can fall. This is called hypogonadism, or androgen deficiency.",
      },
      {
        kind: "p",
        text: "Having a low reading is not the same as having a problem. The question is whether your levels are low and causing symptoms.",
      },
      { kind: "h2", text: "What do low testosterone symptoms feel like?" },
      {
        kind: "p",
        text: "Low testosterone symptoms can build slowly, so many men do not notice them at first. They tend to fall into four groups. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
      },
      { kind: "h3", text: "Sex drive and sexual function" },
      {
        kind: "p",
        text: "You may notice less interest in sex or trouble getting or keeping an erection. Erection changes also have heart, blood vessels and mood-related causes, so they are not a reliable sign on their own. If erections are your main concern, you can read about how erectile dysfunction is assessed.",
        links: [
          {
            text: "how erectile dysfunction is assessed",
            href: "/mens-health/erectile-dysfunction/",
          },
        ],
      },
      { kind: "h3", text: "Energy, sleep and mood" },
      {
        kind: "p",
        text: "You may feel tired and low on energy, sleep poorly, or notice a low or irritable mood. Some men also get hot flushes.",
      },
      { kind: "h3", text: "Body changes" },
      {
        kind: "p",
        text: "Some men notice less muscle bulk and strength, more body fat around the belly, or a longer recovery after exercise. These changes can be slow and easy to put down to a busy life.",
      },
      { kind: "h3", text: "Thinking and focus" },
      {
        kind: "p",
        text: "You might find it harder to concentrate or remember things. Men often call this brain fog.",
      },
      {
        kind: "p",
        text: "Not everyone has all of these, and many of them have other causes too. (Source: Hormones Australia, 2026)",
      },
      {
        kind: "h2",
        text: "Why can't symptoms alone tell you if testosterone is low?",
      },
      {
        kind: "p",
        text: "Low testosterone symptoms alone cannot confirm a problem, because nearly all of them overlap with other common conditions. In Australia, a diagnosis needs consistent symptoms plus blood results that are repeatedly low. (Source: RACGP, Australian Family Physician, 2014; Hormones Australia, 2026)",
      },
      {
        kind: "p",
        text: "The numbers back up the caution. RACGP's male androgen disorders update puts organic hypogonadism, meaning a clear problem with the testes or the hormone-signalling glands, at about 1 in 500 Australian men. (Source: RACGP, Australian Family Physician, 2014)",
        links: [
          {
            text: "RACGP's male androgen disorders update",
            href: "https://www.racgp.org.au/afp/2014/may/male-androgen-disorders",
          },
        ],
      },
      {
        kind: "p",
        text: "For many men, the picture is more everyday. Hormones Australia notes that men who carry extra weight can have lower testosterone without any disorder of the testes or the glands that control them. (Source: Hormones Australia, 2026)",
        links: [
          {
            text: "Hormones Australia",
            href: "https://www.hormones-australia.org.au/endocrine-diseases/hypogonadism/",
          },
        ],
      },
      {
        kind: "p",
        text: "A review of men referred to two Gold Coast hospitals between 2020 and 2024 points the same way. Most did not have structural disease of the hormone-producing glands, and the authors suggest checking metabolic and reversible contributors first. (Source: Griffith University and Gold Coast Hospital and Health Service, Endocrine, 2026)",
      },
      {
        kind: "p",
        text: "In this group, the cause was more often something other than a damaged gland. That is why a careful look at your whole health matters.",
      },
      { kind: "h2", text: "What else could be causing these symptoms?" },
      {
        kind: "image",
        src: `${IMAGE_BASE}low-testosterone-symptoms-other-causes.webp`,
        alt: "Flat icons of a moon, cloud, low battery and glass around a central circle",
      },
      {
        kind: "p",
        text: "Many everyday health issues can mimic low testosterone symptoms. The table below shows common lookalikes and how a practitioner tells them apart.",
      },
      {
        kind: "table",
        head: [
          "Symptom",
          "How low testosterone may contribute",
          "Other common explanations",
          "What helps sort it out",
        ],
        rows: [
          [
            "Constant tiredness",
            "Low energy is a recognised symptom",
            "Poor sleep, sleep apnoea, anaemia, thyroid problems, stress",
            "Sleep history, blood tests including thyroid and iron",
          ],
          [
            "Low mood or irritability",
            "Mood changes can occur",
            "Depression, anxiety, ongoing stress, alcohol",
            "Mood screening, talking through life pressures",
          ],
          [
            "Low sex drive",
            "A recognised symptom",
            "Relationship stress, depression, some medicines, tiredness",
            "Review of medicines, mood and relationships",
          ],
          [
            "Erection changes",
            "Can be linked",
            "Blood pressure, diabetes, heart health, anxiety",
            "Check of blood pressure, blood sugar and heart risk",
          ],
          [
            "Loss of muscle or weight gain",
            "May be linked",
            "Less activity, ageing, type 2 diabetes, high alcohol intake",
            "Weight, waist and activity review, blood sugar test",
          ],
          [
            "Poor concentration",
            "Can occur",
            "Poor sleep, stress, thyroid issues, depression",
            "Sleep review, thyroid test, mental health check",
          ],
        ],
      },
      {
        kind: "p",
        text: "Some medicines can also lower testosterone levels. Your practitioner needs a full list of everything you take, including over-the-counter products and supplements. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
      },
      {
        kind: "p",
        text: "Excess body weight, long-term conditions such as diabetes, and some mental health conditions such as depression are also linked with lower testosterone. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
      },
      {
        kind: "p",
        text: "Sleep is one of the most common lookalikes. Our article on why sleep matters for overall health explains how closely sleep, mood and weight are linked.",
        links: [
          {
            text: "why sleep matters for overall health",
            href: "/article/why-sleep-is-essential-for-chronic-pain-weight-and-overall-health/",
          },
        ],
      },
      { kind: "h2", text: "Does getting older mean lower testosterone?" },
      {
        kind: "p",
        text: "Not by itself. Most older Australian men have testosterone levels within the normal range, and healthy ageing alone may not cause marked drops. (Source: RACGP, 2014)",
      },
      {
        kind: "p",
        text: "Older men as a group do tend to have lower levels than younger men, but for most this is not a concern unless symptoms are present. The terms “male menopause” and “andropause” have no medical meaning, and the change in men is gradual, unlike menopause in women. (Source: Hormones Australia, 2026; healthdirect Australia, 2024)",
      },
      {
        kind: "p",
        text: "Normal ranges also differ by age. The Endocrine Society of Australia position statement reports a mass spectrometry reference interval of 7.4 to 28.0 nmol/L in unselected young men and 6.4 to 25.7 nmol/L in very healthy men aged 70 to 89. (Source: Endocrine Society of Australia, Medical Journal of Australia, 2016) Labs use their own ranges, so your result is always read against the range printed on your report.",
      },
      { kind: "h2", text: "How is low testosterone actually checked?" },
      {
        kind: "image",
        src: `${IMAGE_BASE}low-testosterone-morning-blood-test.webp`,
        alt: "Alarm clock and glass of water on linen in morning light",
      },
      {
        kind: "p",
        text: "Low testosterone is checked with a conversation, an examination where needed, and blood tests. A single result is rarely enough on its own. Here are the usual steps in a low testosterone assessment.",
        links: [
          {
            text: "low testosterone assessment",
            href: "/mens-health/low-testosterone/",
          },
        ],
      },
      {
        kind: "ol",
        items: [
          "**Symptom review.** Your practitioner asks what you are noticing and how long it has been going on.",
          "**Morning testosterone blood test.** The first test is usually done on a fasting sample taken in the morning, when levels are usually at their highest. Your practitioner may add related hormones, such as LH, FSH and SHBG. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
          "**Repeat testing.** Testosterone levels vary, so a low first result needs to be confirmed with a repeat test before anything is concluded. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
          "**Results in context.** Your result is read alongside your symptoms, weight, sleep, mood and other health conditions, not in isolation.",
          "**A plan.** If further steps are appropriate, your practitioner explains the options, what follow-up would involve, and the benefits and risks. If they are not, the focus shifts to finding the real cause. Results vary, and individual circumstances differ, so speak with a registered health practitioner about what applies to you.",
        ],
      },
      {
        kind: "p",
        text: "A practitioner can arrange the testing through pathology and imaging referrals, and you can have the sample taken at a collection centre near you. Whether Medicare covers a pathology test depends on the test and your circumstances, so ask your practitioner or the collection centre about costs before you attend.",
        links: [
          {
            text: "pathology and imaging referrals",
            href: "/online-doctor/pathology-imaging-referrals/",
          },
        ],
      },
      {
        kind: "h2",
        text: "What should you do before you see a practitioner?",
      },
      {
        kind: "p",
        text: "A little preparation makes the appointment more useful. This checklist helps your practitioner see the full picture.",
      },
      {
        kind: "checklist",
        items: [
          "Write down your main symptoms and roughly when each started",
          "Note how well you are sleeping, and whether a partner has noticed snoring or breathing pauses",
          "List every medicine and supplement you take",
          "Count how much alcohol you drink in a typical week",
          "Note any recent illness, injury, weight change or big life stress",
          "Write down your questions, including any you feel awkward about",
        ],
      },
      {
        kind: "p",
        text: "If you would like to talk through your situation with a registered practitioner, wherever you live in Australia, the team at Horizon Health Care Partners is happy to help.",
        links: [{ text: "Horizon Health Care Partners", href: "/contact/" }],
      },
      { kind: "h2", text: "When should you see a doctor sooner?" },
      {
        kind: "callout",
        title: "See a doctor soon if you notice:",
        items: [
          "Swollen or tender breasts",
          "Loss of facial or body hair",
          "Small, soft testes, or testicular pain, swelling or a lump",
          "Loss of height, or a fracture from a minor fall",
          "Low mood that does not lift",
        ],
      },
      {
        kind: "callout",
        title: "Get help straight away if you have:",
        items: [
          "Chest pain, shortness of breath or sudden weakness",
          "Thoughts of self-harm",
        ],
        footer:
          "In an emergency, call 000. For crisis support, call Lifeline 13 11 14 (24 hours) or Beyond Blue 1300 22 4636.",
      },
      {
        kind: "p",
        text: "Low testosterone symptoms are not an emergency. But the signs above can point to other conditions that need attention, so do not wait for them to settle. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
      },
      {
        kind: "p",
        text: "If low mood is a big part of what you are feeling, our mental health support page explains what is available.",
        links: [
          {
            text: "mental health support",
            href: "/online-doctor/mental-health/",
          },
        ],
      },
      { kind: "h2", text: "Frequently asked questions" },
      {
        kind: "faq",
        items: [
          {
            q: "What are the first signs of low testosterone?",
            a: "The first signs are often subtle. You may notice lower sex drive, ongoing tiredness, a flatter mood or less motivation. Because these also happen with poor sleep, stress and other conditions, a blood test is the only way to know whether testosterone is involved.",
          },
          {
            q: "How do I know if it is low testosterone or something else?",
            a: "You cannot tell from symptoms alone. A practitioner reviews your history, sleep, mood, weight and medicines, then arranges blood tests. They read the results in context. Many men find another cause, such as sleep problems or stress, and some find more than one.",
          },
          {
            q: "What testosterone level is considered low?",
            a: "There is no single number that suits every man. Labs use their own reference ranges, and levels change through the day and between days. In Australia, a diagnosis needs consistent symptoms plus repeated low results, usually from fasting morning samples. Your practitioner reads your result in context. (Source: Hormones Australia, 2026; RACGP, 2014)",
          },
          {
            q: "Can stress or poor sleep lower testosterone?",
            a: "They may play a part. Australian health sources link excess weight and long-term health conditions with lower testosterone, and point to healthy habits such as regular exercise, a balanced diet and keeping stress down. Poor sleep, stress and heavy drinking can also cause tiredness and low mood on their own, so a practitioner will usually look at them first. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
          },
          {
            q: "Do I need more than one blood test?",
            a: "Usually, yes. Testosterone levels vary through the day and between days, so a single low result is not enough to diagnose a problem. Australian health sources advise confirming a low result with a repeat blood test, usually a fasting morning sample. Your practitioner will tell you when to repeat it. (Source: healthdirect Australia, 2024; Hormones Australia, 2026)",
          },
          {
            q: "Can low testosterone happen in younger men?",
            a: "Yes. Hypogonadism can affect men at any age. Causes include genetic conditions such as Klinefelter syndrome, which affects about 1 in 450 to 700 Australian men, as well as pituitary or testicular problems. Symptoms in younger men still need a proper assessment. (Source: Hormones Australia, 2026)",
          },
          {
            q: "Can I get tested through telehealth?",
            a: "Yes. A practitioner can discuss your symptoms by video or phone and arrange the right blood tests, which you complete at a pathology collection centre. Any further steps depend on your results and your practitioner's clinical judgement. Telehealth does not suit every situation, and you may be referred for an in-person review.",
          },
        ],
      },
      {
        kind: "note",
        text: "This article is general information only and is not a substitute for personal medical advice. Speak with a registered health practitioner about your own situation.",
      },
    ],
  },
  {
    /*
     * Published 2026-12-01 from the supplied markdown, one of three that
     * day. Slug, meta title, meta description and the three image filenames
     * with their alt text are the document's own.
     *
     * No `moneyPage`: not asked for. It links /online-doctor/mental-health/
     * in its own closing copy.
     *
     * ⚠️ This article carries emergency instructions in two places — the
     * panel above the first heading and the red-flag panel in "When it might
     * not be anxiety" — and both say to call 000 for chest pain. That is the
     * document's own structure and the repetition is deliberate: a reader who
     * lands mid-article from search must not have to scroll up to find it.
     * Do not consolidate them.
     *
     * The crisis numbers (Lifeline 13 11 14, Beyond Blue 1300 22 4636,
     * Medicare Mental Health 1800 595 212) are the document's. If one changes
     * it changes here, not in a component.
     */
    slug: "physical-symptoms-of-anxiety",
    title: "The Physical Symptoms of Anxiety People Often Miss",
    metaTitle: "Physical Symptoms of Anxiety You Might Be Missing (2026)",
    description:
      "Physical symptoms of anxiety can hide in your gut, muscles and sleep. Spot the easy-to-miss signs, the red flags needing urgent care, and your next steps.",
    topic: "Mental health",
    date: "2026-12-01",
    readTime: "8 min read",
    image: `${IMAGE_BASE}physical-symptoms-of-anxiety-hero.webp`,
    imageAlt:
      "Sunlit eucalyptus leaves with soft green tones against a blurred bushland background",
    blocks: [
      {
        kind: "p",
        text: "Your stomach knots before work, your chest feels tight, and your hands tingle, yet you don't feel worried. It is easy to wonder what is going on. This guide covers the physical symptoms of anxiety that people often miss, when to get urgent help instead, and where to find support in Australia.",
      },
      {
        kind: "callout",
        title: "Urgent:",
        text: "call 000 and ask for an ambulance if your chest pain is severe, getting worse or has lasted more than 10 minutes, or you are unsure of the cause (Source: Healthdirect, 2024). In crisis? Call Lifeline on 13 11 14 or Beyond Blue on 1300 22 4636.",
      },
      {
        kind: "callout",
        title: "Quick answer:",
        text: "Anxiety can cause body symptoms such as a racing heart, a churning stomach, muscle tension, tingling, tiredness and poor sleep. Many people notice these before they notice worry. Only a registered health practitioner can tell you what is causing them.",
      },
      { kind: "h2", text: "Why anxiety shows up in your body" },
      {
        kind: "p",
        text: "Anxiety switches on your body's fight-or-flight response, so physical symptoms of anxiety are a normal part of it, not a sign you are imagining things. When your brain senses a threat, it releases adrenaline. Your autonomic nervous system then speeds up your heart and breathing and tightens your muscles.",
      },
      {
        kind: "p",
        text: "Anxiety is common. The National Study of Mental Health and Wellbeing found that 17.2% of Australians aged 16 to 85 had an anxiety disorder in the past 12 months, the most common group of mental disorders (Source: ABS, 2023).",
        links: [
          {
            text: "National Study of Mental Health and Wellbeing",
            href: "https://www.abs.gov.au/statistics/health/mental-health/national-study-mental-health-and-wellbeing/latest-release",
          },
        ],
      },
      {
        kind: "p",
        text: "Women were affected more than men, at 21.1% compared with 13.3% (Source: ABS, 2023, via Beyond Blue). Among 16 to 24 year olds, almost half of young women (45.5%) and one third of young men (32.4%) had a mental disorder, with anxiety the most common (Source: ABS, 2023).",
      },
      {
        kind: "p",
        text: "About 1 in 4 Australians will have an anxiety disorder at some stage (Source: Healthdirect, 2024). Types include generalised anxiety disorder, panic disorder and social anxiety disorder.",
      },
      { kind: "h2", text: "The physical symptoms most people already know" },
      {
        kind: "p",
        text: "The most familiar signs are a racing heart, sweating, shortness of breath and trembling. Healthdirect lists these, plus dizziness, a churning stomach, a dry mouth and feeling hot (Source: Healthdirect, 2024). Beyond Blue adds hot and cold flushes, quick breathing, chest tightness and headaches (Source: Beyond Blue, accessed November 2026).",
      },
      {
        kind: "p",
        text: "For the full lists of anxiety symptoms in Australia, see Healthdirect's anxiety information and Beyond Blue's signs and symptoms guide.",
        links: [
          {
            text: "Healthdirect's anxiety information",
            href: "https://www.healthdirect.gov.au/symptoms/anxiety",
          },
          {
            text: "Beyond Blue's signs and symptoms guide",
            href: "https://www.beyondblue.org.au/mental-health/anxiety/signs-and-symptoms",
          },
        ],
      },
      {
        kind: "h2",
        text: "The physical symptoms of anxiety people often miss",
      },
      {
        kind: "image",
        src: `${IMAGE_BASE}physical-symptoms-of-anxiety-body-area-icons.webp`,
        alt: "Six simple icons representing stomach, muscle, tingling, sleep, balance and chest symptoms",
      },
      {
        kind: "p",
        text: "The symptoms people miss most are the quiet ones. They rarely feel worried, so people look for another explanation. The table is a quick guide to possible links, not a diagnosis.",
      },
      {
        kind: "table",
        head: [
          "Body area",
          "What you might notice",
          "Why it gets dismissed",
          "What to tell your practitioner",
        ],
        rows: [
          [
            "Stomach and gut",
            "A churning or upset stomach",
            "Blamed on food or a “sensitive stomach”",
            "When it happens and what else is going on",
          ],
          [
            "Muscles and head",
            "Tight neck, shoulders or jaw; headaches",
            "Blamed on posture or screen time",
            "Where it hurts, how often and what eases it",
          ],
          [
            "Hands, feet and face",
            "Tingling or pins and needles",
            "Seems too odd to be anxiety",
            "Whether it comes with fast breathing or panic",
          ],
          [
            "Energy and sleep",
            "Tiredness, broken sleep, poor concentration",
            "Put down to being busy",
            "How long it has gone on, plus your caffeine and alcohol use",
          ],
          [
            "Head and balance",
            "Light-headedness or feeling “off”",
            "Raises fears of something serious",
            "When it happens and whether you have fainted",
          ],
          [
            "Chest",
            "A tight chest",
            "Frightening, so people fear the worst",
            "Timing, triggers and how long it lasts",
          ],
        ],
      },
      { kind: "h3", text: "Stomach and gut changes" },
      {
        kind: "p",
        text: "A churning stomach is on Healthdirect's list of anxiety symptoms (Source: Healthdirect, 2024). Your gut and brain are closely connected, so stress can change how your stomach feels. Anxiety and stomach problems can show up before a big event or with no obvious trigger.",
      },
      { kind: "h3", text: "Muscle tension and headaches" },
      {
        kind: "p",
        text: "Many people tense their neck, shoulders or jaw without noticing. Headaches are on Beyond Blue's list of physical symptoms (Source: Beyond Blue, accessed November 2026).",
      },
      { kind: "h3", text: "Tingling, numbness and light-headedness" },
      {
        kind: "p",
        text: "When you feel anxious, you may breathe faster without noticing. This is called hyperventilation, and it can leave your hands, feet or face tingling and make you light-headed. Many people ask: can anxiety cause dizziness? Healthdirect lists dizziness as a symptom, but other conditions can cause it too, so get new, strong or ongoing dizziness checked.",
      },
      { kind: "h3", text: "Tiredness, poor sleep and trouble concentrating" },
      {
        kind: "p",
        text: "Healthdirect lists sleep problems and trouble concentrating alongside the physical symptoms (Source: Healthdirect, 2024). Persistent insomnia can also leave you more on edge. The Sleep Health Foundation has information on how anxiety and sleep affect each other.",
      },
      { kind: "h3", text: "Chest tightness and feeling detached" },
      {
        kind: "p",
        text: "Beyond Blue lists tightening of the chest as a symptom (Source: Beyond Blue, accessed November 2026). Anxiety chest tightness can feel frightening. Some people also feel spaced out or disconnected during a panic attack. Treat new chest symptoms as urgent, as the next section explains.",
      },
      { kind: "h2", text: "Why these symptoms are so easy to miss" },
      {
        kind: "p",
        text: "Physical symptoms of anxiety are easy to miss because they feel like other things, can build slowly and often arrive without obvious worry. Beyond Blue says anxiety symptoms can appear suddenly or develop slowly, which makes them hard to notice (Source: Beyond Blue, accessed November 2026). Jean Hailes adds that physical signs can show up without clear psychological ones, which can be hard for clinicians to spot too (Source: Jean Hailes, accessed November 2026).",
      },
      {
        kind: "p",
        text: "So you can have hidden signs of anxiety and feel calm in your head. Some then worry about every body sensation, which is called health anxiety and can keep the cycle going.",
      },
      {
        kind: "p",
        text: "Of Australians with a 12-month mental disorder, 45.1% saw a health professional for their mental health (Source: ABS, 2023). That figure covers all mental disorders, not anxiety alone. Healthdirect also notes that untreated anxiety can raise the chance of other mental health problems, including depression (Source: Healthdirect, 2024).",
      },
      { kind: "h2", text: "When it might not be anxiety" },
      {
        kind: "p",
        text: "Some symptoms need urgent medical care, not a guess, and chest pain is the main one. Healthdirect advises treating chest pain as heart-related until proven otherwise (Source: Healthdirect, 2024). The Heart Foundation's heart attack warning signs are worth knowing, because some people having a heart attack feel little or no chest pain (Source: Better Health Channel, accessed November 2026).",
        links: [
          {
            text: "Heart Foundation's heart attack warning signs",
            href: "https://www.heartfoundation.org.au/your-heart/heart-attack-warning-signs",
          },
        ],
      },
      {
        kind: "callout",
        title: "Red flags: get urgent help",
        items: [
          "Chest pain that is severe, getting worse or has lasted more than 10 minutes (Source: Healthdirect, 2024)",
          "You think you may be having a heart attack, or you are unsure what is causing your chest pain (Source: Better Health Channel, accessed November 2026)",
          "Fainting, or a sudden, severe symptom that is new for you",
        ],
        footer:
          "Call 000 and ask for an ambulance. Telehealth is not an emergency service.",
      },
      {
        kind: "p",
        text: "Other health issues can look like anxiety too. Healthdirect lists thyroid problems and other long-term conditions among the physical health issues linked with anxiety symptoms, and says doctors may run tests to rule out other conditions (Source: Healthdirect, 2024).",
      },
      {
        kind: "p",
        text: "Hormone changes around perimenopause can sometimes bring symptoms that overlap with anxiety. If that sounds like you, our guide to perimenopause or menopause may help.",
        links: [
          {
            text: "perimenopause or menopause",
            href: "/article/perimenopause-vs-menopause/",
          },
        ],
      },
      { kind: "h2", text: "How a practitioner looks at the whole picture" },
      {
        kind: "p",
        text: "A registered practitioner will ask about your symptoms, how long you have had them and how they affect daily life, then consider other possible causes. A registered health practitioner diagnoses anxiety when symptoms affect how you function and cause distress (Source: Healthdirect, 2024).",
      },
      {
        kind: "p",
        text: "Where clinically appropriate, your practitioner may arrange pathology and imaging referrals or suggest an in-person check. Telehealth suits many concerns, but not all, and your practitioner will tell you if you need a face-to-face assessment or a GP review. To see what to expect, read how a telehealth consultation works.",
        links: [
          {
            text: "pathology and imaging referrals",
            href: "/online-doctor/pathology-imaging-referrals/",
          },
          {
            text: "how a telehealth consultation works",
            href: "/how-it-works/",
          },
        ],
      },
      { kind: "h2", text: "What can help, and where to go next" },
      {
        kind: "image",
        src: `${IMAGE_BASE}physical-symptoms-of-anxiety-symptom-notebook.webp`,
        alt: "Open notebook and pen beside a cup of tea on a timber table",
      },
      {
        kind: "p",
        text: "Self-care, talking therapy and support from a GP or other registered practitioner can all play a part, and the right mix depends on you. Results vary and individual circumstances differ, so speak with a registered health practitioner about what suits your situation.",
      },
      {
        kind: "p",
        text: "Healthdirect suggests these self-care steps (Source: Healthdirect, 2024):",
      },
      {
        kind: "ul",
        items: [
          "Regular physical activity (check with your doctor first if you have not exercised in a long time)",
          "Less caffeine, including tea, coffee, cola and energy drinks",
          "Limiting alcohol and cigarettes, and getting enough sleep",
          "Relaxation and slow, controlled breathing (Healthdirect says these may help some people manage physical symptoms)",
        ],
      },
      {
        kind: "p",
        text: "Psychological therapy, such as cognitive behaviour therapy (CBT), is another option. Your practitioner will talk through other treatment options with you where clinically appropriate.",
      },
      {
        kind: "p",
        text: "Healthdirect says online programs such as MindSpot and This Way Up may suit mild to moderate anxiety, and they can be easier to reach from rural and remote areas (Source: Healthdirect, 2024).",
      },
      {
        kind: "p",
        text: "For subsidised psychology sessions, the main Medicare pathway is Better Access. You need a Mental Health Treatment Plan and a separate referral, and from 1 November 2025 both must come from your usual GP or MyMedicare-registered practice (Source: Department of Health, Disability and Ageing, 2026).",
      },
      {
        kind: "p",
        text: "Eligible people can claim up to 10 individual and 10 group sessions per calendar year (Source: Department of Health, Disability and Ageing, 2025).",
      },
      {
        kind: "p",
        text: "Rules can change, so check with your GP or Services Australia. For advice and local services, call Medicare Mental Health on 1800 595 212 (Source: Healthdirect, 2024).",
      },
      {
        kind: "p",
        text: "To prepare for an appointment, try these steps (Source: Healthdirect, 2024):",
      },
      {
        kind: "ol",
        items: [
          "Note what you feel and when it happens.",
          "Record how long it has gone on and how often.",
          "Add what makes it better or worse, including sleep, caffeine and alcohol.",
          "List other health conditions, past test results and anything you already take.",
          "Say how it affects work, sleep and relationships.",
        ],
      },
      {
        kind: "p",
        text: "If you would like to talk through your situation with a registered practitioner anywhere in Australia, by video or phone, the team at Horizon Health Care Partners is happy to help. You can also read about mental health support online.",
        links: [
          { text: "Horizon Health Care Partners", href: "/contact/" },
          {
            text: "mental health support online",
            href: "/online-doctor/mental-health/",
          },
        ],
      },
      { kind: "h2", text: "Frequently asked questions" },
      {
        kind: "faq",
        items: [
          {
            q: "What are the physical symptoms of anxiety?",
            a: "Common physical symptoms of anxiety include a racing heart, shortness of breath, sweating, trembling, dizziness, a churning stomach and a dry mouth. Healthdirect and Beyond Blue also list poor sleep, headaches, chest tightness and trouble concentrating (Source: Healthdirect, 2024; Beyond Blue, accessed November 2026). Only a registered health practitioner can tell you what is causing yours.",
          },
          {
            q: "Can anxiety cause weird physical symptoms?",
            a: "Yes. Anxiety can cause sensations that feel strange, such as tingling, light-headedness or a tight chest, because your body is in fight-or-flight mode. Odd symptoms can also have other causes, so it is worth having new or ongoing symptoms assessed by a registered health practitioner rather than guessing.",
          },
          {
            q: "Can anxiety cause chest pain, and how do I know it isn't my heart?",
            a: "Anxiety and panic attacks can cause chest pain, but you cannot reliably tell the cause yourself. Healthdirect advises treating chest pain as heart-related until proven otherwise. If it is severe, getting worse, has lasted more than 10 minutes, or you are unsure, call 000 and ask for an ambulance (Source: Healthdirect, 2024).",
          },
          {
            q: "Can anxiety cause dizziness, tingling or numbness?",
            a: "It can. Dizziness and light-headedness are on Healthdirect's list of anxiety symptoms (Source: Healthdirect, 2024), and fast breathing can leave your hands, feet or face tingling. Other conditions can cause these too, so have new, severe or ongoing symptoms checked by a registered practitioner. Call 000 for sudden, severe symptoms.",
          },
          {
            q: "How long do physical symptoms of anxiety last?",
            a: "It varies. A panic attack is a sudden, intense episode, while other symptoms can come and go. Beyond Blue says anxious feelings usually pass, but with an anxiety condition they are more frequent or do not go away (Source: Beyond Blue, accessed November 2026). Results vary and individual circumstances differ, so speak with a registered health practitioner if symptoms persist.",
          },
          {
            q: "Can you have anxiety without feeling worried?",
            a: "Yes. Jean Hailes notes that physical signs of anxiety can appear without obvious psychological ones (Source: Jean Hailes, accessed November 2026). You might notice a tight stomach, headaches or poor sleep but not racing thoughts. If body symptoms keep returning without a clear cause, a registered practitioner can help you work out why.",
          },
          {
            q: "Do I need a referral to see a psychologist under Medicare?",
            a: "In most cases, yes. You need a Mental Health Treatment Plan and a separate referral, and from 1 November 2025 both must come from your usual GP or MyMedicare-registered practice (Source: Department of Health, Disability and Ageing, 2026). Psychiatrists and paediatricians can also refer directly, and eligible people can claim up to 10 individual and 10 group sessions per calendar year (Source: Department of Health, Disability and Ageing, 2025). Rules can change, so confirm current details with your GP or Services Australia.",
          },
        ],
      },
      {
        kind: "note",
        text: "This article is general information only and is not a substitute for personal medical advice from a registered health practitioner. Individual results vary, and in an emergency you should call 000.",
      },
    ],
  },
  {
    /*
     * Published 2026-12-01 from the supplied markdown, one of three that
     * day. Its own metadata block gave the slug, meta title, meta description
     * and the three image filenames with their alt text, and those are used
     * verbatim.
     *
     * No `moneyPage`: not asked for, per the rule in the header. The article
     * links /mens-health/ in its own closing copy anyway.
     *
     * ⚠️ This one names a condition — erectile dysfunction — all the way
     * through, including in the slug and the meta title, and that is correct.
     * AHPRA and the TGA draw the line at the medicine, not the condition; see
     * the header of `restricted-terms.test.ts`. It names no medicine, no class
     * and no brand, and it promises no outcome: every claim is attributed to a
     * named Australian source and the three "results vary" qualifiers are the
     * document's own.
     */
    slug: "erectile-dysfunction-and-heart-health",
    title:
      "Erectile Dysfunction and Heart Health: The Link Australian Men Should Know",
    metaTitle: "Erectile Dysfunction and Heart Health | Horizon Health",
    description:
      "ED is often an early signal of cardiovascular change. Understand the causes, the link to heart health, and what an assessment covers.",
    topic: "Men's health",
    date: "2026-12-01",
    readTime: "9 min read",
    image: `${IMAGE_BASE}erectile-dysfunction-causes-heart-health-hero.webp`,
    imageAlt:
      "Illustrated terracotta heart with branching sage and blue lines resembling blood vessels",
    blocks: [
      {
        kind: "p",
        text: "You notice your erections are not as reliable as they used to be, and you end up searching at midnight for answers. Is it stress, age, or something deeper? This article explains the main erectile dysfunction causes, how ED and heart disease can be connected, and what a sensible check involves.",
      },
      {
        kind: "p",
        text: "Erectile dysfunction (ED) in Australia is common, and many men worry about it quietly. Everyone's situation differs, so treat this as general information and not a diagnosis.",
      },
      { kind: "h2", text: "Erectile dysfunction causes: the short answer" },
      {
        kind: "callout",
        title: "Quick answer:",
        text: "ED usually has more than one cause. Blood vessel problems, type 2 diabetes, high blood pressure, high cholesterol, hormones, nerves, some medicines, stress and lifestyle can all play a part. The blood vessels that supply the penis are small, so ED can sometimes appear before other signs of heart disease. That is why ongoing ED deserves a proper check.",
      },
      {
        kind: "p",
        text: "ED means ongoing difficulty getting or keeping an erection firm enough for sex. An occasional off night is common and not automatically a concern.",
      },
      {
        kind: "p",
        text: "About 1 in 5 Australian men aged 40 and over report moderate or severe ED (Source: Healthy Male, 2024; Sax Institute, 2013). Estimates vary because studies count ED differently, and healthdirect reports up to 2 in 3 men over 45 (Source: healthdirect, 2023). Either way, erectile dysfunction in Australia is common enough that you are far from alone.",
      },
      { kind: "h2", text: "What causes erectile dysfunction?" },
      {
        kind: "p",
        text: "An erection needs healthy blood flow, working nerves, a signal from the brain and a settled mind (Source: Healthy Male, 2024). When one of these is off, ED can follow, and often more than one is involved.",
      },
      {
        kind: "table",
        head: [
          "Cause group",
          "Common examples",
          "What a practitioner may check",
        ],
        rows: [
          [
            "Blood vessels",
            "Atherosclerosis, high blood pressure, high cholesterol",
            "Blood pressure, cholesterol, heart risk",
          ],
          ["Metabolic", "Type 2 diabetes, excess weight", "Blood glucose, weight"],
          [
            "Hormones and nerves",
            "Low testosterone, nerve injury, pelvic surgery",
            "History, targeted tests",
          ],
          [
            "Mind and mood",
            "Stress, performance worry, depression, relationship strain",
            "Mood, sleep, stress",
          ],
          [
            "Lifestyle",
            "Smoking, heavy alcohol use, inactivity",
            "Daily habits",
          ],
          [
            "Medicines",
            "Some prescription and over-the-counter products",
            "Full medicines review",
          ],
        ],
      },
      {
        kind: "p",
        text: "These erectile dysfunction causes often overlap, which is why a single explanation is rare. healthdirect describes ED as usually a mix of physical and psychological factors (Source: healthdirect, 2023).",
      },
      { kind: "h3", text: "Blood vessel and heart-related causes" },
      {
        kind: "p",
        text: "Vascular causes of ED are common. Over time, plaque can build up in artery walls (atherosclerosis) and limit blood flow to the heart, brain and penis (Source: Healthy Male, 2024).",
      },
      {
        kind: "p",
        text: "Your blood vessels need a healthy inner lining (the endothelium) to widen when needed. Poor endothelial function, called endothelial dysfunction, is thought to be one link between ED and heart disease (Source: Jackson et al., International Journal of Clinical Practice, 2013).",
      },
      { kind: "h3", text: "Diabetes, blood pressure and cholesterol" },
      {
        kind: "p",
        text: "Type 2 diabetes, high blood pressure and high cholesterol can damage blood vessels and nerves over time. You are more than twice as likely to have ED if you have diabetes (Source: Healthy Male, 2026). Raised blood pressure or cholesterol often causes no symptoms, so a simple check is the only way to know.",
      },
      { kind: "h3", text: "Hormones, nerves and some medicines" },
      {
        kind: "p",
        text: "Low testosterone can be involved for some men, and a practitioner can check whether it is relevant to you. Some medicines can also affect erections, so never stop a medicine without advice from your practitioner.",
      },
      { kind: "h3", text: "Stress, anxiety, mood and relationships" },
      {
        kind: "p",
        text: "Worry about erections can make them harder to get, which feeds more worry. Ten to Men, a large Australian study, linked sexual difficulties to mental health conditions (Source: Ten to Men, BMC Public Health, 2016).",
      },
      { kind: "h3", text: "Smoking, alcohol, weight and inactivity" },
      {
        kind: "p",
        text: "The same study linked sexual difficulties to smoking, harmful alcohol use and drug use (Source: Ten to Men, BMC Public Health, 2016).",
      },
      {
        kind: "h2",
        text: "Why erectile dysfunction and heart health are linked",
      },
      {
        kind: "image",
        src: `${IMAGE_BASE}erectile-dysfunction-heart-link-small-arteries.webp`,
        alt: "Illustration comparing a wide blood vessel with a much narrower one",
      },
      {
        kind: "p",
        text: "The process that narrows arteries around the heart can also affect the smaller arteries in the penis. So ED can be an early sign that your blood vessels are under strain.",
      },
      {
        kind: "p",
        text: "The arteries supplying the penis are only about 1 to 2 mm wide, so problems can show up there first. Research cited by Healthy Male suggests ED can appear two to three years before cardiovascular symptoms, and three to five years before an event such as a heart attack or stroke (Source: Healthy Male, 2024).",
      },
      {
        kind: "p",
        text: "This is a general pattern, not a timetable for any one man. Individual circumstances differ, so speak with a registered health practitioner about your own situation. Read Healthy Male's explainer on ED and cardiovascular disease for more detail.",
        links: [
          {
            text: "Healthy Male's explainer on ED and cardiovascular disease",
            href: "https://healthymale.org.au/health-article/why-erectile-dysfunction-is-a-major-red-flag-for-cardiovascular-disease",
          },
        ],
      },
      {
        kind: "p",
        text: "Shared risk factors help explain why some erectile dysfunction causes overlap with heart disease risk. These include high blood pressure, high cholesterol, smoking, excess weight and inactivity. ED does not mean you have heart disease. It means your wider health deserves a look.",
      },
      {
        kind: "h2",
        text: "What Australian research found about ED and heart disease",
      },
      {
        kind: "p",
        text: "The largest Australian study found that the more severe a man's ED, the higher his risk of heart-related hospital admission and death during follow-up.",
      },
      {
        kind: "p",
        text: "The 45 and Up Study followed about 95,000 men aged 45 and over for two to three years, and risk rose step by step with ED severity (Source: Banks et al., PLOS Medicine, 2013). You can read the full 45 and Up Study paper in PLOS Medicine.",
        links: [
          {
            text: "45 and Up Study paper in PLOS Medicine",
            href: "https://doi.org/10.1371/journal.pmed.1001372",
          },
        ],
      },
      {
        kind: "p",
        text: "Among men with no previous cardiovascular disease, severe ED was linked to about a 60% higher risk of hospital admission for ischaemic heart disease and about a 93% higher risk of death from any cause during follow-up, compared with no ED (Source: Banks et al., PLOS Medicine, 2013). The lead researcher says ED is more likely a signal of “silent” heart disease than a cause (Source: Sax Institute, 2013).",
      },
      {
        kind: "callout",
        title: "How to read these numbers:",
        text: "The study shows a link, not proof that ED causes heart disease. A higher relative risk is not a prediction for you, so speak with a registered health practitioner about your own situation. The data is from 2013, so newer research may add detail.",
      },
      {
        kind: "p",
        text: "Heart disease is a major issue for Australian men. Cardiovascular disease was the underlying cause of 42,300 deaths in 2024, or 23% of all deaths. Coronary heart disease was the single biggest cause of disease burden for men that year (Source: AIHW, 2026).",
      },
      {
        kind: "p",
        text: "In 2022 to 24, 7.3% of men reported cardiovascular disease, compared with 5.5% of women (Source: AIHW, 2026). See AIHW's heart, stroke and vascular disease data for the full picture.",
        links: [
          {
            text: "AIHW's heart, stroke and vascular disease data",
            href: "https://www.aihw.gov.au/reports/heart-stroke-vascular-diseases/hsvd-facts/contents/summary",
          },
        ],
      },
      {
        kind: "h2",
        text: "Who should pay closer attention to ED risk factors?",
      },
      {
        kind: "p",
        text: "Any man with ongoing ED deserves attention, but some ED risk factors raise the stakes. These include diabetes, high blood pressure, high cholesterol, smoking and a family history of heart disease.",
      },
      {
        kind: "table",
        head: ["You cannot change", "You may be able to change"],
        rows: [
          ["Age", "High blood pressure"],
          [
            "Being male (men generally carry higher heart risk)",
            "High cholesterol",
          ],
          ["Family history", "Smoking"],
          [
            "Aboriginal and Torres Strait Islander background (higher reported rates of heart, stroke and vascular disease)",
            "Excess weight, inactivity, heavy alcohol use, poor diet",
          ],
        ],
      },
      { kind: "p", text: "(Source: Healthy Male, 2024)" },
      {
        kind: "p",
        text: "ED is not only an older man's issue. Up to 10% of men under 40 are affected (Source: Healthy Male, 2026).",
      },
      {
        kind: "p",
        text: "Heart Foundation Australia describes the Heart Health Check as a Medicare-funded heart risk assessment through general practice (Source: Heart Foundation Australia, 2026). Eligibility depends on your age and background, and Aboriginal and Torres Strait Islander people can qualify from a younger age, so ask your GP.",
      },
      {
        kind: "h2",
        text: "When to see a doctor about ED, and when it is an emergency",
      },
      {
        kind: "p",
        text: "See a doctor if ED keeps happening, worries you, or comes with other symptoms. A practitioner can help work out your erectile dysfunction causes. Call 000 for chest pain or signs of a stroke.",
      },
      {
        kind: "callout",
        title: "Call 000 straight away if you have:",
        items: [
          "Chest pain, pressure or tightness",
          "Severe shortness of breath",
          "Pain spreading to your arm, jaw or back",
          "Sudden weakness, a drooping face or trouble speaking",
        ],
      },
      { kind: "p", text: "**Book a check soon if:**" },
      {
        kind: "ul",
        items: [
          "ED keeps happening or worries you",
          "ED comes with chest tightness or breathlessness when you exert yourself",
          "You also have diabetes, high blood pressure, high cholesterol or a family history of heart disease",
          "ED started after you began a new medicine (do not stop it without advice)",
        ],
      },
      {
        kind: "p",
        text: "Many men wait. Only 30% of Australian men aged 40 and over with moderate to severe ED had discussed it with a health professional, and men in rural or regional areas were less likely to receive treatment (Source: Healthy Male, 2024).",
      },
      {
        kind: "p",
        text: "If low mood or anxiety is weighing on you, tell your practitioner. If you are in crisis, call Lifeline on 13 11 14, Beyond Blue on 1300 22 4636 or MensLine Australia on 1300 78 99 78. Free 24-hour nurse advice is available from healthdirect on 1800 022 222 (Source: healthdirect, 2023). In Queensland, call 13 HEALTH (13 43 25 84).",
      },
      { kind: "h2", text: "What a heart-aware ED check can involve" },
      {
        kind: "image",
        src: `${IMAGE_BASE}erectile-dysfunction-heart-aware-check-steps.webp`,
        alt: "Five simple icons showing steps in a heart-aware health check",
      },
      {
        kind: "p",
        text: "A good check looks at your whole health, not only your erections. It usually covers your history, medicines, blood pressure and some blood tests.",
      },
      {
        kind: "ol",
        items: [
          "**Talk through your history and medicines.** Cover when ED started, your mood, sleep, alcohol, smoking and family history, plus every medicine you take, including heart medicines and supplements.",
          "**Check blood pressure and weight.** These need an in-person or home reading.",
          "**Look for erectile dysfunction causes with tests.** This may include cholesterol and blood glucose, and hormone tests only where clinically appropriate. Your practitioner can arrange pathology and imaging referrals, and you can share results through My Health Record.",
          "**Estimate your heart risk.** A Heart Health Check through a general practice uses an absolute cardiovascular risk calculator to estimate your chance of a heart attack or stroke (Source: Heart Foundation Australia, 2026).",
          "**Agree on the next steps.** These may include lifestyle changes, support for stress or mood, further tests or a referral.",
        ],
        links: [
          {
            text: "pathology and imaging referrals",
            href: "/online-doctor/pathology-imaging-referrals/",
          },
        ],
      },
      {
        kind: "p",
        text: "Telehealth suits a first conversation and arranging tests, but it cannot measure your blood pressure or record an ECG on its own, so some men need an in-person review. If you are new to it, see how a telehealth consultation works.",
        links: [
          {
            text: "how a telehealth consultation works",
            href: "/how-it-works/",
          },
        ],
      },
      { kind: "h2", text: "What helps both your heart and your erections" },
      {
        kind: "p",
        text: "The habits that protect your heart also look after your blood vessels more broadly, so they may support erectile function too. Healthy Male names smoking, heavy alcohol use, excess weight, inactivity and poor diet as changeable risk factors (Source: Healthy Male, 2024).",
      },
      {
        kind: "ul",
        items: [
          "Move your body regularly",
          "Quit smoking",
          "Keep alcohol in check",
          "Work towards a healthy weight",
          "Eat a balanced diet",
          "Protect your sleep and manage stress",
          "Know your blood pressure, cholesterol and blood glucose",
        ],
      },
      {
        kind: "p",
        text: "For more on sleep, see our article on why sleep is essential for overall health.",
        links: [
          {
            text: "why sleep is essential for overall health",
            href: "/article/why-sleep-is-essential-for-chronic-pain-weight-and-overall-health/",
          },
        ],
      },
      {
        kind: "p",
        text: "Results vary and individual circumstances differ. Speak with a registered health practitioner before making big changes, especially if you have a heart condition or take regular medicines. You can find more in our men's health information.",
        links: [{ text: "men's health information", href: "/mens-health/" }],
      },
      {
        kind: "p",
        text: "If you would like to talk through your situation with a registered doctor or nurse practitioner in Australia, the team at Horizon Health Care Partners is happy to help.",
        links: [{ text: "Horizon Health Care Partners", href: "/" }],
      },
      { kind: "h2", text: "Frequently asked questions" },
      {
        kind: "faq",
        items: [
          {
            q: "Is erectile dysfunction a sign of heart problems?",
            a: "It can be. ED and heart disease share causes, such as narrowed blood vessels and high blood pressure. In a large Australian study, men with more severe ED had a higher risk of heart-related hospital admission (Source: Banks et al., PLOS Medicine, 2013). ED does not mean you have heart disease, but ongoing ED is worth raising with a registered health practitioner.",
          },
          {
            q: "What causes ED in younger men?",
            a: "Stress, anxiety, low mood, alcohol, smoking and relationship strain can all contribute. Physical causes such as blood vessels, hormone or blood sugar problems can also occur. Ten to Men found sexual difficulties affect men of all ages (Source: Ten to Men, BMC Public Health, 2016). A practitioner can help work out which causes apply to you.",
          },
          {
            q: "Can ED be reversed?",
            a: "It depends on the cause. When stress, alcohol, smoking, weight or inactivity play a part, changing them may support erectile function for some men. Other causes need medical assessment. Results vary and individual circumstances differ, so no outcome can be promised. A registered health practitioner can talk through what may apply to you.",
          },
          {
            q: "Should I see a doctor about ED?",
            a: "Yes, if it keeps happening, worries you, or comes with symptoms such as chest tightness or breathlessness on effort. An occasional off night is common. Only 30% of Australian men aged 40 and over with moderate to severe ED had discussed it with a health professional (Source: Healthy Male, 2024). For chest pain or stroke signs, call 000.",
          },
          {
            q: "Can ED be assessed through telehealth?",
            a: "Telehealth suits a first conversation about your history, medicines and symptoms, and it can be used to arrange tests. It cannot replace an in-person blood pressure check or ECG when you need one. Individual circumstances differ, so a registered health practitioner can advise on the right approach for you.",
          },
        ],
      },
      {
        kind: "note",
        text: "This article offers general information only and is not medical advice or a diagnosis. Individual circumstances vary, so speak with a registered health practitioner about your own situation.",
      },
    ],
  },
  {
    /*
     * Published 2026-10-29 from the supplied markdown. Slug, meta title, meta
     * description, excerpt and the three image filenames are its own.
     *
     * No `moneyPage`: this one was not asked for, per the rule in the header.
     */
    slug: "perimenopause-vs-menopause",
    title: "Perimenopause or Menopause? How to Tell Where You Are",
    metaTitle: "Perimenopause vs Menopause: How to Tell",
    description:
      "Perimenopause vs menopause explained for Australians: the 12-month rule, overlapping symptoms and red flags. Work out where you might be and when to see a GP.",
    topic: "Women's health",
    date: "2026-10-29",
    readTime: "9 min read",
    image: `${IMAGE_BASE}perimenopause-vs-menopause-hero.webp`,
    imageAlt: "Blank open notebook and pen beside a cup of tea on linen",
    blocks: [
      {
        kind: "p",
        text: "Your periods have gone unpredictable, you're awake at 3am, and nobody has told you whether this is the start of something or the end of it. The perimenopause vs menopause question confuses many women, because the two stages share symptoms and the dividing line is only clear in hindsight. This article explains the difference between perimenopause and menopause, how to work out where you might be, and when to see a doctor.",
      },
      {
        kind: "p",
        text: "Everyone's experience differs, so treat this as general information and not a diagnosis.",
      },
      { kind: "h2", text: "Perimenopause vs menopause: the short answer" },
      {
        kind: "callout",
        title: "Quick answer:",
        text: "Perimenopause is the lead-up to menopause, when your hormone levels swing and symptoms often begin. Menopause is a single point in time, confirmed after 12 months in a row without a period. After that, you are in postmenopause for the rest of your life.",
      },
      {
        kind: "p",
        text: "Many people use these words as if they mean the same thing, but they don't. The stages of menopause run in order: perimenopause, then menopause, then postmenopause. For a plain-English overview, see Jean Hailes menopause information.",
        links: [
          {
            text: "Jean Hailes menopause information",
            href: "https://www.jeanhailes.org.au/health-topics/menopause/",
          },
        ],
      },
      {
        kind: "table",
        head: [
          "Stage",
          "What it is",
          "Typical timing in Australia",
          "Periods",
          "Hormones",
        ],
        rows: [
          [
            "Perimenopause",
            "The transition before menopause",
            "Usually starts in the 40s, around age 47, and lasts 4 to 6 years on average",
            "Irregular, and some months may be skipped",
            "Levels fluctuate",
          ],
          [
            "Menopause",
            "The point after 12 months in a row with no period and no other medical reason",
            "Average age is 51, and most women reach it between 45 and 55",
            "None for 12 months",
            "Oestrogen and progesterone are low",
          ],
          [
            "Postmenopause",
            "The rest of your life after menopause",
            "From menopause onwards",
            "None",
            "Oestrogen and progesterone stay low",
          ],
        ],
      },
      {
        kind: "p",
        text: "(Sources: Department of Health, Disability and Ageing, 2026; Jean Hailes for Women's Health, 2024; healthdirect, 2025)",
      },
      {
        kind: "p",
        text: "Timing varies and individual circumstances differ, so a registered health practitioner can help you work out what applies to you. This article says “women”, but trans and gender-diverse people can go through these changes too.",
      },
      { kind: "h2", text: "Where one stage ends and the next begins" },
      {
        kind: "image",
        src: `${IMAGE_BASE}perimenopause-vs-menopause-bushland-path.webp`,
        alt: "Narrow path winding through eucalyptus bushland in soft morning mist",
      },
      {
        kind: "p",
        text: "Perimenopause ends 12 months after your final period, and that is the point you have reached menopause. For perimenopause vs menopause, the 12-month rule is the dividing line: 12 months in a row with no period and no other medical reason (Source: Department of Health, Disability and Ageing, 2026). The Department of Health perimenopause guide covers this in more detail.",
        links: [
          {
            text: "Department of Health perimenopause guide",
            href: "https://www.health.gov.au/perimenopause/perimenopause?language=en",
          },
        ],
      },
      {
        kind: "p",
        text: "This is why you can only know you've reached menopause by looking back. Jean Hailes suggests tracking your periods once they start changing, so you know when 12 months have passed (Source: Jean Hailes for Women's Health, 2024).",
      },
      {
        kind: "p",
        text: "How long does perimenopause last? Jean Hailes says it usually starts around age 47 and lasts 4 to 6 years on average, while healthdirect gives about 4 to 8 years (Sources: Jean Hailes for Women's Health, 2024; healthdirect, 2025).",
      },
      {
        kind: "p",
        text: "The Australasian Menopause Society also gives an average of 4 to 8 years (Source: Australasian Menopause Society, 2016). Results vary and individual circumstances differ, so a registered health practitioner can talk through what this may look like for you.",
      },
      { kind: "h2", text: "What changes in your periods first" },
      {
        kind: "p",
        text: "Changes in your periods are usually the first of the early signs of perimenopause. They may come more or less often, last longer or shorter, and be lighter or heavier, and some months you may have none (Source: healthdirect, 2025).",
      },
      {
        kind: "p",
        text: "A simple diary helps. Note the date each period starts, how heavy it is, and any symptoms such as night sweats. After a few months, patterns are easier to see.",
      },
      {
        kind: "p",
        text: "You can still become pregnant until menopause is confirmed. If you are sexually active and your period stops, healthdirect advises taking a pregnancy test (Source: healthdirect, 2025). If pregnancy matters to you, or you want to avoid it, talk with a registered health practitioner about contraception.",
      },
      { kind: "h2", text: "Symptoms that overlap between stages" },
      {
        kind: "p",
        text: "Menopausal symptoms usually start in perimenopause, so perimenopause vs menopause symptoms overlap a lot (Source: Jean Hailes for Women's Health, 2024). Hormone levels rise and fall during perimenopause, which can bring physical and emotional changes (Source: healthdirect, 2025).",
      },
      { kind: "p", text: "Symptoms people commonly report include:" },
      {
        kind: "ul",
        items: [
          "Hot flushes and night sweats",
          "Trouble sleeping and tiredness",
          "Mood swings, low mood or anxiety",
          "Brain fog",
          "Headaches, muscle aches and joint pain",
          "Vaginal dryness and itchy skin",
          "Changes in sexual desire",
          "Weight gain and wee (urinary) problems",
        ],
      },
      {
        kind: "p",
        text: "(Sources: healthdirect, 2025; Jean Hailes for Women's Health, 2024)",
      },
      {
        kind: "p",
        text: "Experiences differ a great deal from person to person. If poor sleep is part of your picture, read about how sleep affects your health.",
        links: [
          {
            text: "how sleep affects your health",
            href: "/article/why-sleep-is-essential-for-chronic-pain-weight-and-overall-health/",
          },
        ],
      },
      {
        kind: "p",
        text: "If low mood or anxiety is weighing on you, tell a practitioner. If you are in crisis, call Lifeline on 13 11 14 or Beyond Blue on 1300 22 4636.",
      },
      { kind: "h2", text: "Do you need a blood test to tell?" },
      {
        kind: "p",
        text: "Usually not. Healthdirect says tests are usually not needed to confirm perimenopause, which is diagnosed from your age, symptoms and period changes (Source: healthdirect, 2025). In the typical 45 to 55 range, doctors don't usually measure hormone levels (Source: Department of Health, Disability and Ageing, 2026).",
      },
      {
        kind: "p",
        text: "The Australasian Menopause Society advises against measuring FSH, LH, AMH, oestradiol or testosterone in symptomatic women over 45. Results are unlikely to change management, and levels can change from day to day, so one result can mislead (Source: Australasian Menopause Society, 2016). Their guidance on diagnosing menopause sets this out.",
        links: [
          {
            text: "guidance on diagnosing menopause",
            href: "https://hub.menopause.org.au/channel/resourcesforhealthprofessionals",
          },
        ],
      },
      {
        kind: "p",
        text: "Tests may still be considered if you are under 45, because an FSH test may help diagnose menopause in that age group (Source: healthdirect, 2025).",
      },
      {
        kind: "p",
        text: "A practitioner may also arrange pathology, such as a full blood count, iron studies or a thyroid test, to look for other causes (Source: Australasian Menopause Society, 2016). Whether you need any test is a decision for you and your practitioner.",
      },
      { kind: "h2", text: "When the 12-month rule does not work" },
      {
        kind: "p",
        text: "The 12-month rule is the simplest way to tell perimenopause vs menopause, but it depends on your periods. It is harder to use if you don't have periods, or if something else affects your bleeding. These situations need extra care:",
      },
      {
        kind: "ul",
        items: [
          "**Hormonal contraception.** If it changes or stops your bleeding, your periods may not be a reliable guide, and hormone blood tests are not helpful while you are using it (Source: Australasian Menopause Society, 2016). Ask your practitioner what that means for you.",
          "**Hysterectomy.** It is more difficult to know if you have reached menopause when you do not have periods (Source: Jean Hailes for Women's Health, 2024).",
          "**Premature or early menopause.** Menopause before 40 is called premature, and between 40 and 45 is called early (Source: healthdirect, 2025). About 1 in 15 women in Australia experience early menopause or premature ovarian insufficiency (POI) (Source: AIHW, citing Department of Health, Disability and Ageing, 2026).",
          "**Surgery or cancer treatment.** These can cause sudden menopause (Source: healthdirect, 2025).",
        ],
      },
      {
        kind: "p",
        text: "Other conditions can look like menopausal symptoms, including thyroid problems, low iron and depression (Source: Australasian Menopause Society, 2016). Pregnancy and PCOS can also change your periods. If you are under 45 and notice changes, speak to a practitioner rather than waiting. This can be an emotional time, especially if you hoped to have children.",
        links: [{ text: "PCOS", href: "/womens-health/pcos-management/" }],
      },
      { kind: "h2", text: "Red flags: when to see a doctor sooner" },
      {
        kind: "p",
        text: "Changes in your periods are normal in perimenopause, but some changes need checking. Healthdirect advises seeing a doctor for the first three signs below, or if symptoms affect your daily life (Source: healthdirect, 2025). The others are also worth raising.",
      },
      { kind: "p", text: "See a doctor soon if you notice:" },
      {
        kind: "ul",
        items: [
          "Bleeding that is very heavy or lasts longer than usual",
          "Bleeding between periods",
          "Bleeding after sex",
          "Any bleeding after 12 months without a period",
          "Menopausal symptoms before age 45",
          "Worries about your emotional or mental health",
        ],
      },
      {
        kind: "callout",
        title: "Urgent:",
        text: "If you have chest pain, trouble breathing or severe bleeding, call 000. If you are in crisis, call Lifeline on 13 11 14 or Beyond Blue on 1300 22 4636.",
      },
      {
        kind: "h2",
        text: "How to work out where you are, and getting support",
      },
      {
        kind: "image",
        src: `${IMAGE_BASE}perimenopause-vs-menopause-four-step-path.webp`,
        alt: "Four illustrated icons: calendar, notebook, magnifying glass and speech bubble",
      },
      {
        kind: "p",
        text: "Telling perimenopause vs menopause on your own is hard, but you can gather the right clues. If you are wondering how to know if you're in perimenopause, this four-step path is a good start:",
      },
      {
        kind: "ol",
        items: [
          "**Track your periods.** Note the first day of each period and how heavy it is. Count the months since your last one.",
          "**Note your symptoms.** Write down sleep, hot flushes, mood and anything else, and how much they affect your day.",
          "**Consider other explanations.** Pregnancy, thyroid problems, low iron, hormonal contraception or a hysterectomy can all change the picture.",
          "**Talk to a registered practitioner, such as your GP.** Take your notes along. They can review your history, discuss whether any tests make sense, and talk through your options. Individual circumstances differ.",
        ],
      },
      {
        kind: "p",
        text: "Telehealth suits many people, but some need an in-person exam or tests. See how a telehealth consultation works, or try the short online pre-screening quiz to see whether booking makes sense. It is not a diagnosis.",
        links: [
          {
            text: "how a telehealth consultation works",
            href: "/how-it-works/",
          },
          { text: "short online pre-screening quiz", href: "/quiz/" },
        ],
      },
      {
        kind: "p",
        text: "Reliable Australian information is easy to find. Jean Hailes, the Australasian Menopause Society, RANZCOG and the RACGP all publish information on menopause. Healthdirect's nurse line (1800 022 222) is open 24 hours a day (Source: healthdirect, 2025). Jean Hailes and the Department of Health also offer information for First Nations women and in other languages.",
      },
      {
        kind: "p",
        text: "Support is growing too. Medicare has covered menopause health assessments since 1 July 2025, for an initial two-year period, and nearly 105,000 women had one by May 2026 (Source: Minister for Health and Ageing media release, 2026).",
      },
      {
        kind: "p",
        text: "These assessments are billed by GPs and prescribed medical practitioners in general practice (Source: MBS Online, 2025), so check eligibility with your provider.",
      },
      {
        kind: "p",
        text: "Australia's first national clinical guidelines for perimenopause and menopause are being developed by Monash University's Australian Living Evidence Collaboration, with the Australasian Menopause Society, the Endocrine Society of Australia, Jean Hailes and the Australian Academy of Health and Medical Sciences. They will be updated as new evidence appears (Source: Australian Government media release, 2026).",
      },
      {
        kind: "p",
        text: "A 2024 Senate inquiry found gaps in clinician training and consistency of care (Source: Medical Forum, reporting on the 2024 Senate inquiry), and the AIHW has identified eight data gaps on perimenopause and menopause (Source: AIHW, 2026).",
      },
      {
        kind: "p",
        text: "If you would like to talk through your situation with a registered doctor or nurse practitioner in Australia, the team at Horizon Health Care Partners is happy to help with menopause and perimenopause care.",
        links: [
          { text: "Horizon Health Care Partners", href: "/" },
          {
            text: "menopause and perimenopause care",
            href: "/womens-health/menopause/",
          },
        ],
      },
      { kind: "h2", text: "Frequently asked questions" },
      {
        kind: "faq",
        items: [
          {
            q: "Can I be in perimenopause if I'm still having periods?",
            a: "Yes. Perimenopause is the lead-up to menopause, so you can still have periods during it, although they often become irregular. Menopause is only confirmed after 12 months in a row without a period and no other medical reason (Source: Department of Health, Disability and Ageing, 2026). If your periods are changing, a registered health practitioner can talk through your situation.",
          },
          {
            q: "At what age does perimenopause usually start in Australia?",
            a: "It usually starts around age 47, and often begins in the 40s, though for some it starts earlier (Source: Jean Hailes for Women's Health, 2024). The average age of menopause in Australia is 51, and most women reach it between 45 and 55 (Source: Department of Health, Disability and Ageing, 2026). Timing varies, so a registered health practitioner can help with your situation.",
          },
          {
            q: "How long does perimenopause last?",
            a: "Jean Hailes says perimenopause lasts 4 to 6 years on average in Australia, while healthdirect gives about 4 to 8 years (Sources: Jean Hailes for Women's Health, 2024; healthdirect, 2025). It ends 12 months after your final period. Results vary and individual circumstances differ, so speak with a registered health practitioner about what to expect for you.",
          },
          {
            q: "Can I still get pregnant during perimenopause?",
            a: "Yes. You can still become pregnant until menopause is confirmed, even when your periods are irregular (Source: healthdirect, 2025). If you want to avoid pregnancy, or you are hoping for one, a registered health practitioner can talk through your options with you and explain what suits your situation.",
          },
          {
            q: "Do I need a blood test to confirm perimenopause or menopause?",
            a: "Usually not. Healthdirect says tests are usually not needed to confirm perimenopause (Source: healthdirect, 2025), and the Australasian Menopause Society advises against hormone tests in symptomatic women over 45 (Source: Australasian Menopause Society, 2016). Tests may be considered if you are under 45. A registered health practitioner can advise on your situation.",
          },
          {
            q: "How can I tell where I am if I use hormonal contraception or have had a hysterectomy?",
            a: "Without a natural period pattern, the 12-month rule is harder to use, so it is more difficult to know where you are (Source: Jean Hailes for Women's Health, 2024). Your symptoms, age and health history become more important. A registered health practitioner can look at the whole picture and decide whether any tests make sense for you.",
          },
          {
            q: "When should I see a doctor about my symptoms?",
            a: "See a doctor if symptoms affect your daily life, or if you have very heavy bleeding, bleeding between periods or bleeding after sex (Source: healthdirect, 2025). Also seek advice for any bleeding after menopause, symptoms before age 45, or worries about your mental health. In an emergency, call 000.",
          },
        ],
      },
      {
        kind: "note",
        text: "This article offers general information only and is not medical advice or a diagnosis. Individual circumstances vary, so speak with a registered health practitioner about your own situation.",
      },
    ],
  },
  {
    /*
     * Published 2026-10-29 from the supplied markdown. Its own metadata block
     * gave the slug, meta title, meta description, excerpt and the three
     * image filenames, and those are used verbatim rather than rewritten.
     *
     * `title` is the document's H1 and `metaTitle` its "Meta title" line.
     * They were collapsed into one when this shipped, which put the meta
     * title on the page as the headline.
     */
    slug: "why-weight-comes-back-after-a-diet",
    title:
      "Why Weight Comes Back After a Diet, and What Changes the Pattern",
    metaTitle: "Why Weight Comes Back After Dieting: What Research Shows",
    description:
      "Why weight comes back after dieting: hunger hormones, metabolism and daily habits all play a part. Explore the research and when to speak to a practitioner.",
    topic: "Weight management",
    date: "2026-10-29",
    readTime: "8 min read",
    image: `${IMAGE_BASE}why-weight-comes-back-after-dieting-hero.webp`,
    imageAlt:
      "Open blank notebook, pen and cup of herbal tea beside eucalyptus on linen",
    blocks: [
      {
        kind: "p",
        text: "You lost the weight, felt proud, and then the kilos crept back. If you are wondering why weight comes back after dieting, you are not alone, and it is not simply a matter of effort. This article explains what happens in your body, which other factors can play a part, and where professional support fits in Australia.",
      },
      {
        kind: "callout",
        title: "Quick answer:",
        text: "After weight loss, your body tends to raise hunger signals and use less energy at rest. In one Australian study, hunger-related hormone changes were still present a year later. Habits, sleep, stress and medical conditions can also play a part. Results vary, so speak with a registered health practitioner about your situation.",
      },
      {
        kind: "h2",
        text: "Why weight comes back after dieting, and how common it is",
      },
      {
        kind: "p",
        text: "Regaining weight after a diet is common, and it usually reflects how your body responds to weight loss, not a lack of effort. Researchers describe a high rate of weight regain after diet-induced weight loss (Source: Sumithran et al., New England Journal of Medicine, 2011).",
      },
      {
        kind: "p",
        text: "Estimates of exactly how many people regain vary between studies and sources, so treat any single number with care. Repeated loss and regain has a name: weight cycling, or yo-yo dieting.",
      },
      {
        kind: "p",
        text: "The group affected is large. According to the Australian Institute of Health and Welfare's overweight and obesity report, about 67% of adults, around 13.2 million people, lived with overweight or obesity in 2022-24 (Source: AIHW, Overweight and obesity, 2026).",
        links: [
          {
            text: "Australian Institute of Health and Welfare's overweight and obesity report",
            href: "https://www.aihw.gov.au/reports/overweight-obesity/overweight-and-obesity/contents/how-many",
          },
        ],
      },
      {
        kind: "p",
        text: "Among adults, abdominal obesity rose from 41% to 48% between 2017-18 and 2022-24, and overweight and obesity was the biggest risk factor for ill health and death in Australia in 2024 (Source: AIHW, 2026).",
      },
      {
        kind: "h2",
        text: "What happens in your body after you lose weight",
      },
      {
        kind: "image",
        src: `${IMAGE_BASE}why-weight-comes-back-after-dieting-body-response.webp`,
        alt: "Simple diagram showing hunger signals rising and energy use falling after weight loss",
      },
      {
        kind: "p",
        text: "After weight loss, your body tends to push back. Hunger signals rise and the energy you use at rest can fall, which makes regain more likely.",
      },
      {
        kind: "p",
        text: "In a University of Melbourne and Austin Health study, 50 adults with overweight or obesity lost about 13 kg on a 10-week very-low-energy diet. Hormones that influence hunger shifted in ways expected to increase appetite, and the changes were still present a year later (Source: Sumithran et al., New England Journal of Medicine, 2011). The university's release reported that participants regained about 5 kg over that year (Source: University of Melbourne, 2011).",
      },
      { kind: "h3", text: "Appetite and hunger signals" },
      {
        kind: "p",
        text: "Leptin is a hormone that signals fullness, and ghrelin signals hunger. After weight loss, leptin tends to fall and ghrelin tends to rise, so you may feel hungrier and less satisfied by the same meal (Source: Sumithran et al., 2011).",
      },
      { kind: "h3", text: "Energy use" },
      {
        kind: "p",
        text: "Your basal metabolic rate is the energy your body uses at rest. After weight loss it can fall by more than your smaller body size alone would explain, a process called metabolic adaptation. How much it happens varies between people, and research is still developing.",
      },
      {
        kind: "h3",
        text: "The set point idea: what is established and what is debated",
      },
      {
        kind: "p",
        text: "Set point theory suggests the hypothalamus, the part of the brain that helps control weight, works to defend a weight range your body is used to. Researchers have measured changes in hunger and energy use after weight loss. Scientists still debate whether your body defends one fixed number.",
      },
      {
        kind: "table",
        head: [
          "What shifts",
          "How it can feel",
          "Why a diet alone may not address it",
        ],
        rows: [
          [
            "Appetite hormones (leptin, ghrelin)",
            "Hungrier, and less full after meals",
            "In the Melbourne study, hunger-related changes were still present a year later",
          ],
          [
            "Basal metabolic rate",
            "Weight creeps up on the amount that once held it steady",
            "Eating as you did at your old weight can lead to regain",
          ],
          [
            "Brain weight regulation (hypothalamus, set point)",
            "Weight drifts back towards a previous range",
            "Researchers are still working out how strongly this applies, so experiences differ",
          ],
          [
            "Habits and surroundings",
            "Old routines return when the diet ends",
            "A diet with an end date may not include a plan for what follows",
          ],
        ],
      },
      { kind: "h2", text: "Why the way a diet ends may matter" },
      {
        kind: "p",
        text: "Some diets focus on the weight-loss phase and say little about what comes after. That gap may be part of why weight comes back after dieting.",
      },
      {
        kind: "p",
        text: "Strict, all-or-nothing rules can be hard to keep. When one slips, it can feel like the whole diet has failed, and old habits return. A short plan with no maintenance phase can leave you without a guide for the weeks after the last weigh-in.",
      },
      {
        kind: "p",
        text: "Your surroundings matter too. Large portions, easy access to processed, calorie-dense food and less daily movement can all push in the other direction.",
      },
      {
        kind: "p",
        text: "These are features of the modern food and activity environment, not personal faults. Researchers call this the obesogenic environment. For a shorter read on the maintenance side, see our guide to keeping weight off over the long term.",
        links: [
          {
            text: "our guide to keeping weight off over the long term",
            href: "/article/why-weight-loss-is-difficult-to-maintain-and-what-actually-works-long-term/",
          },
        ],
      },
      { kind: "h2", text: "Other factors a diet alone will not fix" },
      {
        kind: "p",
        text: "Sometimes the answer sits outside your food diary. Health conditions and life factors can affect weight and appetite, and they are worth raising with a registered health practitioner.",
      },
      {
        kind: "p",
        text: "Examples include thyroid conditions, polycystic ovary syndrome (PCOS), sleep apnoea, depression and anxiety, and the hormonal changes of perimenopause and menopause. Some medicines can also affect weight. If you take any, do not stop them without advice, and ask your practitioner or pharmacist about it.",
      },
      {
        kind: "p",
        text: "Poor sleep and ongoing stress can influence appetite. Some people also eat in response to stress or low mood. Both are worth raising with your practitioner.",
      },
      {
        kind: "p",
        text: "A practitioner may also order pathology tests, such as thyroid function, glucose and cholesterol, to look for contributors.",
      },
      {
        kind: "h2",
        text: "What Australian sources say about keeping weight stable",
      },
      {
        kind: "image",
        src: `${IMAGE_BASE}why-weight-comes-back-after-dieting-guidance.webp`,
        alt: "Three closed books and a glass of water on a concrete surface",
      },
      {
        kind: "p",
        text: "In Australia, the RACGP describes obesity as a long-term health matter that needs ongoing management (Source: RACGP, 2025).",
      },
      {
        kind: "p",
        text: "The RACGP released an updated obesity position statement in March 2025. It calls for more government funding for longer GP consultations and fairer access to care, and describes obesity as a condition that can involve periods of relapse and remission (Source: RACGP, 2025).",
      },
      {
        kind: "p",
        text: "The NHMRC rescinded its 2013 clinical guidelines. A draft update to those guidelines, led by Deakin University, went to public consultation in 2024 (Source: Deakin University and the Department of Health and Aged Care, 2024). The National Obesity Strategy 2022-2032 lists tackling weight stigma as one of its principles.",
      },
      {
        kind: "p",
        text: "Dietitians Australia notes that both weight-focused and weight-neutral approaches have established health benefits (Source: Dietitians Australia, media release, 2021).",
      },
      {
        kind: "p",
        text: "No approach works the same for everyone, and no one can promise a result. Results vary, and a registered health practitioner can help you decide what is right for you.",
      },
      {
        kind: "h2",
        text: "Planning for after the diet: a maintenance checklist",
      },
      {
        kind: "p",
        text: "A maintenance plan is a set of decisions you make before a diet ends, so you are not guessing afterwards. Once you understand why weight comes back after dieting, you can plan around it.",
      },
      {
        kind: "ol",
        items: [
          "**Expect hunger and energy changes.** A slip afterwards is information, not failure.",
          "**Define “after” before you finish.** Decide which meal, movement and sleep routines you can keep.",
          "**Consider check-ins.** If it suits you, arrange periodic reviews with your GP, an Accredited Practising Dietitian or another registered practitioner.",
          "**Plan for triggers.** Think ahead about stress, travel, celebrations and low mood.",
          "**Notice regain early.** If weight starts returning, consider talking with your practitioner before reacting with a stricter diet.",
          "**Revisit your goals.** Ask your practitioner what a realistic, health-focused target looks like for you.",
        ],
      },
      {
        kind: "p",
        text: "Results vary and individual circumstances differ, so a registered health practitioner can help you adapt these steps. You can read more about our weight management service on our site.",
        links: [{ text: "weight management", href: "/weight-management/" }],
      },
      { kind: "h2", text: "Where professional support fits in Australia" },
      {
        kind: "p",
        text: "Support can come from several places, including your GP, an Accredited Practising Dietitian, a psychologist and a telehealth practitioner. The right mix depends on your health and goals.",
      },
      {
        kind: "p",
        text: "Understanding why weight comes back after dieting is a useful first step, and you do not have to work out the rest alone. A GP can review your health, order tests and refer you on. An Accredited Practising Dietitian, found through Dietitians Australia, can look at your eating patterns. A psychologist can support your relationship with food and weight.",
        links: [
          {
            text: "Dietitians Australia",
            href: "https://dietitiansaustralia.org.au/find-dietitian",
          },
        ],
      },
      {
        kind: "p",
        text: "Practitioners at Horizon Health Care Partners consult by video or phone across Australia. They review your history and goals and talk through options that are clinically appropriate for you.",
        links: [
          {
            text: "Practitioners at Horizon Health Care Partners",
            href: "/our-practitioners/",
          },
        ],
      },
      {
        kind: "p",
        text: "You and your practitioner decide on any treatment together in a consultation, and a consultation does not promise a particular outcome. Telehealth does not suit everyone, so your practitioner may recommend an in-person review or further tests. Consultation fees apply.",
      },
      {
        kind: "p",
        text: "If you would like to talk through your situation with an AHPRA-registered medical or nurse practitioner anywhere in Australia, the team at Horizon Health Care Partners is happy to help, and you can book a consultation when it suits you.",
        links: [{ text: "book a consultation", href: "/contact/" }],
      },
      { kind: "h2", text: "When to speak to a health professional sooner" },
      {
        kind: "p",
        text: "Speak with a registered health practitioner sooner if regain comes with other symptoms or worry about food.",
      },
      {
        kind: "ul",
        items: [
          "Your weight rises quickly and nothing in your routine has changed.",
          "You have new or unexplained symptoms, such as ongoing tiredness or other changes you cannot explain.",
          "Your weight or appetite changed after you started a new medicine. Do not stop it without advice.",
          "Dieting has become cycles of strict restriction and bingeing, or food and weight fill much of your thinking.",
          "Your mood is low, or you feel hopeless.",
        ],
      },
      {
        kind: "p",
        text: "This article is for adults. If you are pregnant or breastfeeding, speak with your GP before changing how you eat. If you are unsure whether telehealth suits you, how a telehealth consultation works explains when you may need an in-person review or emergency care.",
        links: [
          {
            text: "how a telehealth consultation works",
            href: "/how-it-works/",
          },
        ],
      },
      {
        kind: "callout",
        title: "Need support?",
        text: "In an emergency, call 000. For emotional support at any hour, call Lifeline on 13 11 14 or Beyond Blue on 1300 22 4636. For eating or body image concerns, the Butterfly Foundation National Helpline is open 8am to midnight (AEST/AEDT), seven days a week, on 1800 33 4673. It is not a crisis line and is closed on national public holidays.",
      },
      { kind: "h2", text: "Frequently asked questions" },
      {
        kind: "faq",
        items: [
          {
            q: "Is it normal to regain weight after dieting?",
            a: "Yes, regaining weight after a diet is common, and researchers describe a high rate of regain after diet-induced weight loss (Source: Sumithran et al., 2011). Hunger and energy changes help explain why weight comes back after dieting. Estimates of exactly how many people regain vary between sources. Results vary, and a registered health practitioner can talk through your situation.",
          },
          {
            q: "Why do I regain weight after dieting?",
            a: "After weight loss, hunger hormones such as leptin and ghrelin tend to shift towards stronger appetite, and your basal metabolic rate can fall. Habits, sleep, stress, medical conditions and the food environment can add to this. In an Australian study, hunger-related hormone changes were still present a year after weight loss (Source: Sumithran et al., 2011).",
          },
          {
            q: "How much weight do people regain after dieting?",
            a: "It varies. In one Melbourne study of adults with overweight or obesity, people lost about 13 kg on a very-low-energy diet and regained about 5 kg during the year of follow-up (Source: University of Melbourne, 2011). Estimates of how many people regain differ between sources. Your own experience depends on your health, history and circumstances, so speak with a registered health practitioner rather than relying on averages.",
          },
          {
            q: "Does metabolism slow after weight loss?",
            a: "It can. Your basal metabolic rate, the energy you use at rest, may fall by more than your smaller body size alone would explain, which researchers call metabolic adaptation. How much this happens varies between people, and research is still developing. Appetite, habits and medical factors also matter, so metabolism is rarely the whole story.",
          },
          {
            q: "How long does metabolic adaptation last?",
            a: "The timing is not settled. A key Australian finding is about appetite hormones, which were still altered a year after weight loss in the Melbourne study (Source: Sumithran et al., 2011). Researchers are still studying how long changes in energy use last, and it may vary between people. A registered health practitioner can explain what this may mean for you.",
          },
          {
            q: "Is weight regain my fault?",
            a: "Weight regain is not a sign of personal failure. It reflects a mix of biology, habits, health conditions and the environment around you. The National Obesity Strategy 2022-2032 names tackling weight stigma as a principle (Source: National Obesity Strategy 2022-2032). If you feel stuck in a cycle of blame, your GP, a dietitian or a psychologist can support you.",
          },
          {
            q: "How do I stop gaining weight back after a diet?",
            a: "No single approach works for everyone, and no one can promise a result. Planning for the period after a diet, considering check-ins with a registered practitioner, and looking at sleep, stress and medical factors may help. Speak with a registered health practitioner, such as your GP or an Accredited Practising Dietitian, about what suits your circumstances. Results vary.",
          },
        ],
      },
      {
        kind: "note",
        text: "This article provides general information only and is not medical advice. Individual circumstances and results vary, so speak with a registered health practitioner about your own situation.",
      },
    ],
  },
  {
    slug: "why-weight-loss-is-difficult-to-maintain-and-what-actually-works-long-term",
    title:
      "Why Weight Loss is Difficult to Maintain, and What Actually Works Long-Term",
    description:
      "Achieving weight loss is often possible, but maintaining that weight loss long-term is where most people struggle. This is not due to a lack of willpower. Re",
    topic: "Weight management",
    date: "2026-01-26",
    readTime: "6 min read",
    image: `${IMAGE_BASE}blog-weight-loss.jpeg`,
    imageAlt: "A person preparing a fresh meal at home.",
    moneyPage: {
      label: "Weight management",
      href: "/weight-management/",
    },
    blocks: [
      {
        kind: "p",
        text: "Achieving weight loss is often possible, but maintaining that weight loss long-term is where most people struggle. This is not due to a lack of willpower. Research shows that biological, behavioural, and environmental factors all play a role in why weight regain is common.",
      },
      {
        kind: "p",
        text: "At Horizon Health Care Partners Australia (HHCPA), we take a realistic, evidence-based, and comprehensive approach to long-term weight management.",
      },
      { kind: "h2", text: "Why Weight Regain May Occur" },
      { kind: "p", text: "Many individuals experience:" },
      {
        kind: "ul",
        items: [
          "Initial weight loss",
          "A plateau after several months",
          "Gradual weight regain over time",
        ],
      },
      {
        kind: "p",
        text: "Research shows that more than 50% of lost weight is regained within 2 years, and over 80% may return within 5 years.",
      },
      {
        kind: "p",
        text: "This pattern is extremely common, and importantly, it is driven by physiology, not personal failure.",
      },
      {
        kind: "h2",
        text: "Physiological Adaptation: The Body Fights Back Against Weight Loss",
      },
      {
        kind: "p",
        text: "When you lose weight, your body activates survival mechanisms:",
      },
      { kind: "h3", text: "1. Increased Hunger" },
      {
        kind: "ul",
        items: [
          "Appetite increases significantly after weight loss",
          "The body signals you to eat more",
        ],
      },
      { kind: "h3", text: "2. Slower Metabolism" },
      {
        kind: "ul",
        items: [
          "The body burns fewer calories",
          "Energy expenditure may decrease",
        ],
      },
      { kind: "h3", text: "3. Hormonal Changes" },
      {
        kind: "ul",
        items: [
          "Hormones regulating hunger and satiety shift",
          "Makes maintaining weight loss more difficult",
        ],
      },
      {
        kind: "p",
        text: "These changes are long-lasting and can persist for years, making weight maintenance challenging.",
      },
      { kind: "h2", text: "The Modern Environment Makes It Harder" },
      {
        kind: "p",
        text: "Weight management is also influenced by today’s environment:",
      },
      {
        kind: "ul",
        items: [
          "Easy access to highly processed, calorie-dense foods",
          "Larger portion sizes",
          "Increased sedentary lifestyles",
          "Reduced physical activity in daily life",
        ],
      },
      {
        kind: "p",
        text: "These factors create what researchers call an “obesogenic environment”, which promotes weight gain.",
      },
      { kind: "h2", text: "Why Diets Alone Often Fail" },
      { kind: "p", text: "There is no single “perfect diet.” Research shows:" },
      {
        kind: "ul",
        items: [
          "Low-carb and low-fat diets may produce similar long-term outcomes",
          "Sustainability is more important than strict dietary rules",
          "Extreme approaches may be difficult to maintain",
        ],
      },
      {
        kind: "p",
        text: "While some diets may work short-term, long-term success depends on consistency and behavioural change, not quick fixes.",
      },
      {
        kind: "h2",
        text: "What Actually Works for Long-Term Weight Management",
      },
      {
        kind: "p",
        text: "Evidence supports a multi-factor, long-term approach:",
      },
      { kind: "h3", text: "1. Ongoing Support is Essential" },
      {
        kind: "ul",
        items: [
          "Regular follow-ups may improve outcomes",
          "Weight management requires continuous care, not one-off interventions",
        ],
      },
      { kind: "h3", text: "2. Behavioural Strategies" },
      { kind: "p", text: "Successful long-term strategies include:" },
      {
        kind: "ul",
        items: [
          "Regular self-monitoring (e.g. weight tracking)",
          "Consistent eating patterns",
          "Increased physical activity",
          "Reduced reliance on takeaway/processed foods",
        ],
      },
      { kind: "h3", text: "3. Realistic Expectations" },
      {
        kind: "ul",
        items: [
          "Typical sustainable weight loss is 5 to 10% of body weight",
          "Even small weight loss may lead to significant health benefits",
        ],
      },
      { kind: "h3", text: "4. Addressing Psychology & Habits" },
      {
        kind: "ul",
        items: [
          "Managing emotional eating",
          "Building sustainable routines",
          "Developing flexible, realistic approaches",
        ],
      },
      { kind: "h2", text: "A Comprehensive Approach to Weight Management" },
      {
        kind: "p",
        text: "At HHCPA, we recognise that weight management is not just about diet. It involves:",
      },
      {
        kind: "ul",
        items: [
          "Metabolic health",
          "Sleep and stress",
          "Mental wellbeing",
          "Medical conditions",
          "Individual lifestyle factors",
        ],
      },
      { kind: "p", text: "Our approach focuses on:" },
      {
        kind: "ul",
        items: [
          "Personalised care",
          "Evidence-based treatment options",
          "Long-term support and follow-up",
        ],
      },
      { kind: "h2", text: "Key Takeaway" },
      {
        kind: "p",
        text: "Weight regain is common, expected, and biologically driven. Long-term success comes from:",
      },
      {
        kind: "ul",
        items: [
          "Ongoing support",
          "Sustainable lifestyle changes",
          "Realistic expectations",
          "A personalised, comprehensive care plan",
        ],
      },
      { kind: "h2", text: "References" },
      {
        kind: "p",
        text: "Hall KD, Kahan S. (2018). Maintenance of lost weight and long-term management of obesity. Medical Clinics of North America.",
      },
      {
        kind: "note",
        text: "Disclaimer: This article provides general health information only and is not intended as medical advice. Individual circumstances vary, and readers should consult a qualified health practitioner for personalised assessment and guidance.",
      },
    ],
  },
  {
    slug: "why-sleep-is-essential-for-chronic-pain-weight-and-overall-health",
    title:
      "Why Sleep is Essential for Chronic Pain, Weight, and Overall Health",
    description:
      "Sleep is a fundamental component of health and plays an active role in multiple physiological processes. It is one of the most critical pillars of health. Em",
    topic: "Sleep and recovery",
    date: "2026-01-26",
    readTime: "6 min read",
    image: `${IMAGE_BASE}blog-sleep-health.jpg`,
    imageAlt: "A person resting comfortably in bed.",
    moneyPage: {
      label: "Mental health support",
      href: "/online-doctor/mental-health/",
    },
    blocks: [
      {
        kind: "p",
        text: "Sleep is a fundamental component of health and plays an active role in multiple physiological processes. It is one of the most critical pillars of health. Emerging research shows that sleep is not just a passive state. It plays an active role in pain regulation, metabolism, mental health, and chronic disease prevention.",
      },
      {
        kind: "p",
        text: "At Horizon Health Care Partners Australia (HHCPA), we take a comprehensive approach, recognising that improving sleep can significantly impact overall wellbeing and long-term health outcomes.",
      },
      {
        kind: "h2",
        text: "The Link Between Sleep and Chronic Health Conditions",
      },
      {
        kind: "p",
        text: "Sleep affects multiple systems in the body. Insufficient or poor-quality sleep has been associated with:",
      },
      {
        kind: "ul",
        items: [
          "Chronic pain conditions",
          "Mental health disorders (anxiety, depression)",
          "Cardiovascular disease",
          "Metabolic disorders such as obesity and diabetes",
        ],
      },
      {
        kind: "p",
        text: "Research highlights that sleep deprivation contributes to both the development and worsening of chronic diseases, making it a key modifiable risk factor.",
      },
      { kind: "h2", text: "Sleep and Chronic Pain: A Two-Way Relationship" },
      {
        kind: "p",
        text: "There is a strong bidirectional relationship between sleep and pain:",
      },
      { kind: "h3", text: "1. Poor Sleep Increases Pain Sensitivity" },
      {
        kind: "ul",
        items: [
          "Reduced ability to regulate pain",
          "Increases inflammation and stress responses",
          "Impairs recovery and healing",
        ],
      },
      {
        kind: "p",
        text: "Studies show that sleep disturbances may even precede and predict chronic pain conditions.",
      },
      { kind: "h3", text: "2. Chronic Pain Disrupts Sleep" },
      {
        kind: "ul",
        items: [
          "Causes frequent awakenings",
          "Reduces deep, restorative sleep",
          "Leads to fatigue and reduced function",
        ],
      },
      {
        kind: "p",
        text: "This creates a cycle where pain worsens sleep, and poor sleep worsens pain.",
      },
      { kind: "h2", text: "The Role of Sleep in Weight and Metabolic Health" },
      { kind: "p", text: "Sleep plays a key role in regulating:" },
      {
        kind: "ul",
        items: [
          "Appetite hormones (ghrelin and leptin)",
          "Blood sugar levels",
          "Energy metabolism",
        ],
      },
      { kind: "p", text: "Insufficient sleep is associated with:" },
      {
        kind: "ul",
        items: [
          "Increased hunger and cravings",
          "Weight gain",
          "Higher risk of type 2 diabetes",
        ],
      },
      {
        kind: "p",
        text: "Modern lifestyles, particularly increased screen time and irregular sleep patterns, are contributing to widespread sleep deprivation across all age groups.",
      },
      { kind: "h2", text: "Sleep and Mental Health" },
      { kind: "p", text: "Sleep and mental health are deeply interconnected:" },
      {
        kind: "ul",
        items: [
          "Poor sleep may increase the risk of anxiety and depression",
          "Mental health conditions may also affect sleep quality",
        ],
      },
      {
        kind: "p",
        text: "In adolescents and adults, insufficient sleep has been linked to:",
      },
      {
        kind: "ul",
        items: [
          "Low mood",
          "Reduced cognitive function",
          "Increased stress and emotional dysregulation",
        ],
      },
      { kind: "h2", text: "How Sleep Affects the Body" },
      {
        kind: "p",
        text: "Sleep supports critical biological processes, including:",
      },
      {
        kind: "ul",
        items: [
          "Brain restoration and memory consolidation",
          "Immune system regulation",
          "Hormonal balance",
          "Reduction of inflammation",
        ],
      },
      { kind: "p", text: "Disrupted sleep can lead to:" },
      {
        kind: "ul",
        items: [
          "Increased inflammatory markers",
          "Reduced recovery capacity",
          "Heightened sensitivity to pain",
        ],
      },
      {
        kind: "p",
        text: "Shared biological mechanisms, such as neuroinflammation and stress system dysregulation, help explain why sleep and chronic conditions are closely linked.",
      },
      { kind: "h2", text: "Why This Matters Across the Lifespan" },
      { kind: "p", text: "Sleep impacts health at every stage of life:" },
      {
        kind: "ul",
        items: [
          "Children & Adolescents: Poor sleep can affect brain development and increase future risk of chronic pain and mental health conditions",
          "Adults: Lifestyle, stress, and work patterns influence sleep and chronic disease risk",
          "Older Adults: Sleep disturbances contribute to increased risk of chronic illness, cognitive decline, and reduced quality of life",
        ],
      },
      {
        kind: "p",
        text: "Improving sleep early may help prevent long-term health issues.",
      },
      { kind: "h2", text: "Improving Sleep as Part of Comprehensive Care" },
      {
        kind: "p",
        text: "At HHCPA, we support patients through a comprehensive and individualised approach, which may include:",
      },
      {
        kind: "ul",
        items: [
          "Sleep education and behavioural strategies",
          "Addressing underlying medical conditions",
          "Lifestyle optimisation (nutrition, activity, stress management)",
          "Coordinated care with healthcare providers",
        ],
      },
      {
        kind: "p",
        text: "Improving sleep is not just about rest. It is about enhancing overall health, function, and quality of life.",
      },
      { kind: "h2", text: "Conclusion" },
      {
        kind: "p",
        text: "Sleep is a powerful, modifiable factor in managing:",
      },
      {
        kind: "ul",
        items: [
          "Chronic pain",
          "Weight and metabolic health",
          "Mental wellbeing",
        ],
      },
      {
        kind: "p",
        text: "Addressing sleep disturbances can help break the cycle of chronic conditions and support long-term health outcomes.",
      },
      { kind: "h2", text: "References" },
      {
        kind: "p",
        text: "Ramos AR, Wheaton AG, Johnson DA. (2023). Sleep Deprivation, Sleep Disorders, and Chronic Disease. Preventing Chronic Disease.",
      },
      {
        kind: "note",
        text: "Disclaimer: This article provides general health information only and is not intended as medical advice. Individual circumstances vary, and readers should consult a qualified health practitioner for personalised assessment and guidance.",
      },
    ],
  },
] as const;

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

/**
 * Articles as blog cards.
 *
 * Two pages list the same articles the same way — the homepage's teaser and the
 * knowledge hub index — so both read them from here. Before this they did not:
 * the homepage carried the target's own hardcoded copy of these three, which
 * called them all "General · 3 minutes · May 05, 2026" while the article pages
 * called them "Weight management · 6 min read · 26 Jan 2026". Same three
 * articles, two sets of facts about them, on one site.
 *
 * `limit` is for the teaser, which shows the newest few rather than all of them.
 */
/**
 * The ISO date, rendered the way the cards and the article header show it.
 *
 * "2026-01-26" becomes "26 Jan 2026". Formatted here rather than stored that
 * way so one value feeds both the display and the `datePublished` in the
 * schema, and they cannot disagree.
 *
 * Fixed en-AU and UTC: the output is part of the page, so it must not change
 * with the machine that renders it. A build in another timezone shifting a
 * publication date by a day is the kind of fault nobody looks for.
 */
export function formatArticleDate(iso: string): string {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function articleCards(limit?: number): readonly BlogPost[] {
  return ARTICLES.slice(0, limit).map((article) => ({
    topic: article.topic,
    readTime: article.readTime,
    date: formatArticleDate(article.date),
    title: article.title,
    href: `/article/${article.slug}/`,
    image: article.image,
    alt: article.imageAlt,
  }));
}
