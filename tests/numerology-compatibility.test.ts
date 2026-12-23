import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { calculateCompatibility, calculateLifePath } from "@/lib/numerology";
import {
  formatIsoToRomanianNumeric,
  isDateWithinBounds,
  parseRomanianNumericDate,
} from "@/lib/date-input";

const ROOT = resolve(import.meta.dir, "..");

function readRepoFile(relativePath: string): string {
  return readFileSync(resolve(ROOT, relativePath), "utf8");
}

const VALID_NUMEROLOGY_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33] as const;

const EXPECTED_COMPATIBILITY_MATRIX: Record<number, Record<number, number>> = {
  1: { 1: 100, 2: 85, 3: 60, 4: 60, 5: 85, 6: 60, 7: 85, 8: 30, 9: 60, 11: 55, 22: 55, 33: 55 },
  2: { 1: 85, 2: 100, 3: 60, 4: 85, 5: 60, 6: 85, 7: 60, 8: 85, 9: 60, 11: 95, 22: 55, 33: 55 },
  3: { 1: 60, 2: 60, 3: 100, 4: 30, 5: 60, 6: 85, 7: 60, 8: 60, 9: 85, 11: 55, 22: 55, 33: 55 },
  4: { 1: 60, 2: 85, 3: 30, 4: 100, 5: 60, 6: 60, 7: 60, 8: 85, 9: 60, 11: 55, 22: 95, 33: 55 },
  5: { 1: 85, 2: 60, 3: 60, 4: 60, 5: 100, 6: 60, 7: 85, 8: 60, 9: 60, 11: 55, 22: 55, 33: 55 },
  6: { 1: 60, 2: 85, 3: 85, 4: 60, 5: 60, 6: 100, 7: 60, 8: 60, 9: 60, 11: 55, 22: 55, 33: 95 },
  7: { 1: 85, 2: 60, 3: 60, 4: 60, 5: 85, 6: 60, 7: 100, 8: 60, 9: 60, 11: 55, 22: 55, 33: 55 },
  8: { 1: 30, 2: 85, 3: 60, 4: 85, 5: 60, 6: 60, 7: 60, 8: 100, 9: 60, 11: 55, 22: 55, 33: 55 },
  9: { 1: 60, 2: 60, 3: 85, 4: 60, 5: 60, 6: 60, 7: 60, 8: 60, 9: 100, 11: 55, 22: 55, 33: 55 },
  11: { 1: 55, 2: 95, 3: 55, 4: 55, 5: 55, 6: 55, 7: 55, 8: 55, 9: 55, 11: 100, 22: 90, 33: 90 },
  22: { 1: 55, 2: 55, 3: 55, 4: 95, 5: 55, 6: 55, 7: 55, 8: 55, 9: 55, 11: 90, 22: 100, 33: 90 },
  33: { 1: 55, 2: 55, 3: 55, 4: 55, 5: 55, 6: 95, 7: 55, 8: 55, 9: 55, 11: 90, 22: 90, 33: 100 },
};

describe("numerology compatibility 12x12 matrix", () => {
  test("returns exact expected score and preserves symmetry for every pair", () => {
    expect(calculateCompatibility(3, 4)).toBe(30);
    expect(calculateCompatibility(4, 3)).toBe(30);

    let pairsChecked = 0;
    for (const a of VALID_NUMEROLOGY_NUMBERS) {
      for (const b of VALID_NUMEROLOGY_NUMBERS) {
        const expected = EXPECTED_COMPATIBILITY_MATRIX[a][b];
        const ab = calculateCompatibility(a, b);
        const ba = calculateCompatibility(b, a);

        expect(ab, `calculateCompatibility(${a}, ${b})`).toBe(expected);
        expect(ba, `symmetry calculateCompatibility(${b}, ${a})`).toBe(ab);
        pairsChecked += 1;
      }
    }

    expect(pairsChecked).toBe(144);
  });
});

describe("Romanian numeric date input parser", () => {
  test("formats ISO calendar dates to DD.MM.YYYY", () => {
    expect(formatIsoToRomanianNumeric("1990-08-15")).toBe("15.08.1990");
    expect(formatIsoToRomanianNumeric("2005-01-09")).toBe("09.01.2005");
    expect(formatIsoToRomanianNumeric("2024-02-29")).toBe("29.02.2024");
  });

  test("returns empty for blank or whitespace-only input", () => {
    expect(parseRomanianNumericDate("")).toEqual({ kind: "empty" });
    expect(parseRomanianNumericDate("   ")).toEqual({ kind: "empty" });
  });

  test("parses valid DD.MM.YYYY, alternative separators, and 1-digit day/month", () => {
    const dotted = parseRomanianNumericDate("15.08.1990");
    expect(dotted.kind).toBe("valid");
    if (dotted.kind === "valid") {
      expect(dotted.iso).toBe("1990-08-15");
      expect(dotted.formatted).toBe("15.08.1990");
      expect(dotted.date.getFullYear()).toBe(1990);
      expect(dotted.date.getMonth()).toBe(7);
      expect(dotted.date.getDate()).toBe(15);
    }

    const slashed = parseRomanianNumericDate("5/8/1990");
    expect(slashed.kind).toBe("valid");
    if (slashed.kind === "valid") {
      expect(slashed.iso).toBe("1990-08-05");
      expect(slashed.formatted).toBe("05.08.1990");
    }

    const hyphenated = parseRomanianNumericDate(" 9-1-2001 ");
    expect(hyphenated.kind).toBe("valid");
    if (hyphenated.kind === "valid") {
      expect(hyphenated.iso).toBe("2001-01-09");
      expect(hyphenated.formatted).toBe("09.01.2001");
    }
  });

  test("validates leap years and rejects non-existent calendar dates", () => {
    const leap = parseRomanianNumericDate("29.02.2024");
    expect(leap.kind).toBe("valid");
    if (leap.kind === "valid") {
      expect(leap.iso).toBe("2024-02-29");
      expect(leap.formatted).toBe("29.02.2024");
    }

    expect(parseRomanianNumericDate("29.02.2023")).toEqual({
      kind: "invalid",
      reason: "calendar",
    });
    expect(parseRomanianNumericDate("31.02.1990")).toEqual({
      kind: "invalid",
      reason: "calendar",
    });
    expect(parseRomanianNumericDate("31.04.2025")).toEqual({
      kind: "invalid",
      reason: "calendar",
    });
    expect(parseRomanianNumericDate("00.08.1990")).toEqual({
      kind: "invalid",
      reason: "calendar",
    });
    expect(parseRomanianNumericDate("15.13.1990")).toEqual({
      kind: "invalid",
      reason: "calendar",
    });
  });

  test("rejects malformed strings with format reason", () => {
    expect(parseRomanianNumericDate("15.08.90")).toEqual({
      kind: "invalid",
      reason: "format",
    });
    expect(parseRomanianNumericDate("1990-08-15")).toEqual({
      kind: "invalid",
      reason: "format",
    });
    expect(parseRomanianNumericDate("abc")).toEqual({
      kind: "invalid",
      reason: "format",
    });
  });

  test("enforces minDate and maxDate on calendar-day boundaries regardless of time-of-day", () => {
    const minDate = new Date(1990, 7, 15, 23, 59, 59);
    const maxDate = new Date(2026, 11, 23, 0, 1, 0);

    const onMin = parseRomanianNumericDate("15.08.1990", { minDate, maxDate });
    expect(onMin.kind).toBe("valid");
    expect(isDateWithinBounds(new Date(1990, 7, 15, 0, 0, 0), { minDate, maxDate })).toBe(true);

    const beforeMin = parseRomanianNumericDate("14.08.1990", { minDate, maxDate });
    expect(beforeMin).toEqual({ kind: "invalid", reason: "min" });
    expect(isDateWithinBounds(new Date(1990, 7, 14, 12, 0, 0), { minDate, maxDate })).toBe(false);

    const onMax = parseRomanianNumericDate("23.12.2026", { minDate, maxDate });
    expect(onMax.kind).toBe("valid");
    expect(isDateWithinBounds(new Date(2026, 11, 23, 23, 59, 59), { minDate, maxDate })).toBe(true);

    const afterMax = parseRomanianNumericDate("24.12.2026", { minDate, maxDate });
    expect(afterMax).toEqual({ kind: "invalid", reason: "max" });
    expect(isDateWithinBounds(new Date(2026, 11, 24, 0, 0, 0), { minDate, maxDate })).toBe(false);
  });
});

describe("PR 0A regressions", () => {
  test("numerologie FAQ example for 15 august 1990 matches calculateLifePath and removes anglicism", () => {
    expect(calculateLifePath(new Date(1990, 7, 15))).toBe(6);

    const numerologiePage = readRepoFile("app/numerologie/page.tsx");
    expect(numerologiePage).toContain("15 august 1990");
    expect(numerologiePage).toContain("6 + 8 + 1 = 15");
    expect(numerologiePage).toContain("1 + 5 = 6");
    expect(numerologiePage).not.toContain("1+5+8+1+9+9+0 = 33");
    expect(numerologiePage).not.toContain("un singur digit");
    expect(numerologiePage).not.toContain("—");
    expect(numerologiePage).not.toContain("–");

    const caleaVietiiPage = readRepoFile("app/numerologie/calea-vietii/page.tsx");
    expect(caleaVietiiPage).not.toContain("un singur digit");
    expect(caleaVietiiPage).toContain("o singură cifră");
    expect(caleaVietiiPage).toContain("25.12.1990");
    expect(calculateLifePath(new Date(1990, 11, 25))).toBe(11);
  });

  test("root layout loads latin-ext subset for both Inter and Cinzel", () => {
    const layoutSource = readRepoFile("app/layout.tsx");
    const matches = layoutSource.match(/subsets:\s*\["latin",\s*"latin-ext"\]/g) ?? [];
    expect(matches).toHaveLength(2);
  });

  test("daily card components render zero h1 elements", () => {
    const dailyCards = [
      "components/bioritm/energia-zilei-card.tsx",
      "components/oracle/oracle-card.tsx",
      "components/numerologie/daily-card.tsx",
    ] as const;

    for (const file of dailyCards) {
      const source = readRepoFile(file);
      expect(source, `${file} must not render <h1>`).not.toContain("<h1");
    }
  });

  test("calendar formats month dropdown using ro-RO locale", () => {
    const calendarSource = readRepoFile("components/ui/calendar.tsx");
    expect(calendarSource).toContain('toLocaleString("ro-RO"');
    expect(calendarSource).not.toContain('toLocaleString("default"');
  });
});
