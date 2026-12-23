import {
  type CalendarDate,
  dateToCalendarDate,
  parseCalendarDate,
} from "@/lib/bucharest-calendar";

export type DateInputInvalidReason = "format" | "calendar" | "min" | "max";

export type DateInputParseResult =
  | { kind: "empty" }
  | { kind: "valid"; iso: CalendarDate; date: Date; formatted: string }
  | { kind: "invalid"; reason: DateInputInvalidReason };

export interface DateInputBounds {
  minDate?: Date;
  maxDate?: Date;
}

const ROMANIAN_DATE_PATTERN = /^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/;

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

function toValidBoundIso(bound: Date | undefined): CalendarDate | undefined {
  if (!bound || Number.isNaN(bound.getTime())) {
    return undefined;
  }
  return dateToCalendarDate(bound);
}

export function formatIsoToRomanianNumeric(iso: CalendarDate): string {
  const date = parseCalendarDate(iso);
  return `${padTwo(date.getDate())}.${padTwo(date.getMonth() + 1)}.${String(date.getFullYear()).padStart(4, "0")}`;
}

export function isDateWithinBounds(date: Date, bounds?: DateInputBounds): boolean {
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const iso = dateToCalendarDate(date);
  const minIso = toValidBoundIso(bounds?.minDate);
  if (minIso && iso < minIso) {
    return false;
  }

  const maxIso = toValidBoundIso(bounds?.maxDate);
  if (maxIso && iso > maxIso) {
    return false;
  }

  return true;
}

export function parseRomanianNumericDate(
  raw: string,
  bounds?: DateInputBounds,
): DateInputParseResult {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { kind: "empty" };
  }

  const match = ROMANIAN_DATE_PATTERN.exec(trimmed);
  if (!match) {
    return { kind: "invalid", reason: "format" };
  }

  const [, dayPart, monthPart, yearPart] = match;
  const iso: CalendarDate = `${yearPart}-${monthPart.padStart(2, "0")}-${dayPart.padStart(2, "0")}`;

  let date: Date;
  try {
    date = parseCalendarDate(iso);
  } catch {
    return { kind: "invalid", reason: "calendar" };
  }

  // Compare YYYY-MM-DD strings so time-of-day on Date bounds cannot reject boundary days.
  const minIso = toValidBoundIso(bounds?.minDate);
  if (minIso && iso < minIso) {
    return { kind: "invalid", reason: "min" };
  }

  const maxIso = toValidBoundIso(bounds?.maxDate);
  if (maxIso && iso > maxIso) {
    return { kind: "invalid", reason: "max" };
  }

  return {
    kind: "valid",
    iso,
    date,
    formatted: formatIsoToRomanianNumeric(iso),
  };
}
