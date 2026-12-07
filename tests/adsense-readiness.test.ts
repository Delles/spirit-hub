import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import sitemap from "@/app/sitemap";
import { guides } from "@/data/guides";
import {
  getLifePathReference,
  getPersonalYearReference,
  LIFE_PATH_NUMBERS,
  parseLifePathNumber,
  parsePersonalYearNumber,
  PERSONAL_YEAR_NUMBERS,
} from "@/data/numerology-reference";
import { parseCalendarDate } from "@/lib/bucharest-calendar";
import { calculateLifePath } from "@/lib/numerology";
import { calculatePersonalYear } from "@/lib/personal-year";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

describe("numerology reference library math and editorial depth", () => {
  test("verifying type guards parse valid route slugs and reject malformed inputs", () => {
    for (const num of LIFE_PATH_NUMBERS) {
      expect(parseLifePathNumber(String(num))).toBe(num);
    }
    for (const bad of ["", "0", "10", "12", "11.0", "1abc", " 1", "-1"]) {
      expect(parseLifePathNumber(bad)).toBeNull();
    }

    for (const num of PERSONAL_YEAR_NUMBERS) {
      expect(parsePersonalYearNumber(String(num))).toBe(num);
    }
    for (const bad of ["", "0", "10", "11", "22", "33", "5.0", "5x", "-2"]) {
      expect(parsePersonalYearNumber(bad)).toBeNull();
    }
  });

  test("all 12 Life Path worked examples match calculateLifePath exactly", () => {
    for (const num of LIFE_PATH_NUMBERS) {
      const entry = getLifePathReference(num);
      const calculated = calculateLifePath(parseCalendarDate(entry.workedExample.birthDateIso));
      expect(calculated, `Life Path ${num} (${entry.workedExample.birthDateIso})`).toBe(num);
    }
  });

  test("all 9 Personal Year worked examples match calculatePersonalYear exactly", () => {
    for (const num of PERSONAL_YEAR_NUMBERS) {
      const entry = getPersonalYearReference(num);
      const targetYear = entry.workedExample.targetYear ?? 2027;
      const calculated = calculatePersonalYear(
        parseCalendarDate(entry.workedExample.birthDateIso),
        targetYear
      ).personalYear;
      expect(
        calculated,
        `Personal Year ${num} (${entry.workedExample.birthDateIso}, ${targetYear})`
      ).toBe(num);
    }
  });

  test("every reference entry has 4 sections, 3 FAQs, unique prose, and >= 450 editorial words", () => {
    const seenParagraphs = new Set<string>();

    for (const num of LIFE_PATH_NUMBERS) {
      const entry = getLifePathReference(num);
      expect(entry.sections, `Life Path ${num} sections`).toHaveLength(4);
      expect(entry.faqs, `Life Path ${num} faqs`).toHaveLength(3);

      for (const section of entry.sections) {
        expect(section.body.length).toBeGreaterThanOrEqual(2);
        for (const paragraph of section.body) {
          expect(seenParagraphs.has(paragraph), `Duplicate paragraph in Life Path ${num}`).toBe(
            false
          );
          seenParagraphs.add(paragraph);
        }
      }

      const editorialText = [
        entry.intro,
        entry.workedExample.steps,
        entry.workedExample.summary,
        ...entry.sections.flatMap((section) => [section.heading, ...section.body]),
        ...entry.faqs.flatMap((faq) => [faq.question, faq.answer]),
      ].join(" ");

      expect(countWords(editorialText), `Life Path ${num} word count`).toBeGreaterThanOrEqual(450);
    }

    for (const num of PERSONAL_YEAR_NUMBERS) {
      const entry = getPersonalYearReference(num);
      expect(entry.sections, `Personal Year ${num} sections`).toHaveLength(4);
      expect(entry.faqs, `Personal Year ${num} faqs`).toHaveLength(3);

      for (const section of entry.sections) {
        expect(section.body.length).toBeGreaterThanOrEqual(2);
        for (const paragraph of section.body) {
          expect(
            seenParagraphs.has(paragraph),
            `Duplicate paragraph in Personal Year ${num}`
          ).toBe(false);
          seenParagraphs.add(paragraph);
        }
      }

      const editorialText = [
        entry.intro,
        entry.workedExample.steps,
        entry.workedExample.summary,
        ...entry.sections.flatMap((section) => [section.heading, ...section.body]),
        ...entry.faqs.flatMap((faq) => [faq.question, faq.answer]),
      ].join(" ");

      expect(countWords(editorialText), `Personal Year ${num} word count`).toBeGreaterThanOrEqual(
        450
      );
    }
  });
});

describe("methodology guides depth and sitemap coverage", () => {
  test("all 7 methodology guides have >= 850 words and updatedAt 2026-12-07", () => {
    expect(guides).toHaveLength(7);

    for (const guide of guides) {
      const text = [
        guide.intro,
        ...guide.sections.flatMap((section) => [section.heading, ...section.body]),
        ...guide.faqs.flatMap((faq) => [faq.question, faq.answer]),
      ].join(" ");

      expect(guide.updatedAt, `${guide.slug} updatedAt`).toBe("2026-12-07");
      expect(countWords(text), `${guide.slug} word count`).toBeGreaterThanOrEqual(850);
    }
  });

  test("sitemap includes /contact, all 12 Life Path URLs, all 9 Personal Year URLs, and >= 45 total URLs", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.length).toBeGreaterThanOrEqual(45);
    expect(urls).toContain("https://www.spirithub.ro/contact");

    for (const num of LIFE_PATH_NUMBERS) {
      expect(urls).toContain(`https://www.spirithub.ro/numerologie/calea-vietii/${num}`);
    }

    for (const num of PERSONAL_YEAR_NUMBERS) {
      expect(urls).toContain(`https://www.spirithub.ro/numerologie/an-personal/${num}`);
    }
  });

  test("root layout mounts SiteHeader with all primary routes and /contact exists", () => {
    const root = resolve(import.meta.dir, "..");
    const layoutSource = readFileSync(resolve(root, "app/layout.tsx"), "utf8");
    const headerSource = readFileSync(resolve(root, "components/layout/site-header.tsx"), "utf8");
    const contactSource = readFileSync(resolve(root, "app/contact/page.tsx"), "utf8");

    expect(layoutSource).toContain("<SiteHeader />");
    for (const href of ["/", "/numerologie", "/bioritm", "/ghiduri", "/despre", "/contact"]) {
      expect(headerSource).toContain(`"${href}"`);
    }
    expect(contactSource).toContain("contact@spirithub.ro");
    expect(contactSource).toContain("https://www.spirithub.ro/contact");
  });
});
