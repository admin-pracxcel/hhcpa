import { describe, it, expect } from "vitest";
import { CLINIC, SITE_DISCLAIMER, EMERGENCY_CONTACTS, TRUST_BAR_DEFAULT } from "./clinic";

describe("CLINIC", () => {
  it("carries the registered legal entity and ABN from the Service Agreement", () => {
    expect(CLINIC.legalName).toBe("Horizon Health Care Partners Pty Ltd");
    expect(CLINIC.abn).toBe("92 689 872 811");
  });

  it("exposes a dialable tel: href alongside the display number", () => {
    /* The relationship, not the digits: the href must dial exactly what the
       page displays. Pinning the number here meant a temporary diversion
       touched seven test files instead of one. */
    expect(CLINIC.phone).toMatch(/\d/);
    expect(CLINIC.phoneHref).toBe(`tel:${CLINIC.phone.replace(/\s/g, "")}`);
  });

  it("carries the confirmed business hours", () => {
    expect(CLINIC.hours).toContain("Monday to Friday 8am to 8pm");
    expect(CLINIC.hours).toContain("Saturday and Sunday 8am to 6pm");
    expect(CLINIC.hoursProvisional).toBe(false);
  });

  /*
   * Three renderings of one fact: prose for mid-sentence, a line for the
   * footer, and 24-hour times for the structured data. They must not drift
   * apart — the structured data is the one nobody looks at, and a search
   * engine quoting last month's closing time is the failure that goes
   * unnoticed.
   */
  it("states the same hours in all three forms", () => {
    const times = (value: string) =>
      (value.toLowerCase().match(/\d{1,2}(?::\d{2})?\s?(?:am|pm)/g) ?? []).map(
        (time) => time.replace(":00", "").replace(/\s/g, ""),
      );

    /* "20:00" -> "8pm", so the structured times can be compared with the
       two written forms rather than only with each other. */
    const spoken = (clock: string) => {
      const hour = Number(clock.slice(0, 2));
      const suffix = hour < 12 ? "am" : "pm";
      return `${hour % 12 === 0 ? 12 : hour % 12}${suffix}`;
    };

    const expected = ["8am", "8pm", "8am", "6pm"];
    const display = CLINIC.hoursDisplay.join(" ");
    expect(times(CLINIC.hours)).toEqual(expected);
    expect(times(display)).toEqual(expected);
    expect(
      CLINIC.openingHours.flatMap((block) => [
        spoken(block.opens),
        spoken(block.closes),
      ]),
    ).toEqual(expected);

    for (const day of ["Monday", "Friday", "Saturday", "Sunday", "AEST"]) {
      expect(display).toContain(day);
      expect(CLINIC.hours).toContain(day);
    }
  });

  /*
   * One display line per block of days, each one complete on its own.
   *
   * The footer stacks these under a single clock mark. A reader takes in
   * whichever line is theirs, so a line that named no timezone — or a third
   * line, or one line carrying both blocks and wrapping where the column ran
   * out — is the thing this pins against.
   */
  it("gives the footer one complete line per block of days", () => {
    expect(CLINIC.hoursDisplay).toHaveLength(CLINIC.openingHours.length);
    for (const line of CLINIC.hoursDisplay) {
      expect(line).toContain("AEST");
      expect(line).toMatch(/^\w+day – \w+day · /);
      expect(line.match(/\d{1,2}:\d{2}(?:am|pm)/g)).toHaveLength(2);
    }
  });

  /* Days are written out everywhere. Nothing on this site says "Mon". */
  it("never abbreviates a day name", () => {
    for (const value of [CLINIC.hours, ...CLINIC.hoursDisplay]) {
      expect(value).not.toMatch(
        /\b(?:Mon|Tue|Tues|Wed|Thu|Thur|Thurs|Fri|Sat|Sun)\b/,
      );
    }
  });

  /* The split is the whole point of two blocks: weekdays run later. */
  it("closes later on weekdays than at the weekend", () => {
    const [weekday, weekend] = CLINIC.openingHours;
    expect(weekday.days).toContain("Monday");
    expect(weekend.days).toEqual(["Saturday", "Sunday"]);
    expect(weekday.closes > weekend.closes).toBe(true);
    expect(weekday.opens).toBe(weekend.opens);
  });
});

describe("SITE_DISCLAIMER", () => {
  it("carries every mandated element", () => {
    expect(SITE_DISCLAIMER).toContain("no treatment outcomes are guaranteed");
    expect(SITE_DISCLAIMER).toContain("real-time consultation");
    expect(SITE_DISCLAIMER).toContain("000");
    expect(SITE_DISCLAIMER).toContain("13 11 14");
    expect(SITE_DISCLAIMER).toContain("1300 22 4636");
  });
});

describe("EMERGENCY_CONTACTS", () => {
  it("lists emergency, Lifeline and Beyond Blue with dialable hrefs", () => {
    expect(EMERGENCY_CONTACTS).toHaveLength(3);
    expect(EMERGENCY_CONTACTS.map((c) => c.number)).toEqual([
      "000",
      "13 11 14",
      "1300 22 4636",
    ]);
    for (const contact of EMERGENCY_CONTACTS) {
      expect(contact.href.startsWith("tel:")).toBe(true);
      expect(contact.href).not.toContain(" ");
    }
  });
});

describe("TRUST_BAR_DEFAULT", () => {
  it("has the five items the content doc specifies", () => {
    expect(TRUST_BAR_DEFAULT).toHaveLength(5);
    expect(TRUST_BAR_DEFAULT[0]).toBe("AHPRA-registered practitioners");
  });
});
