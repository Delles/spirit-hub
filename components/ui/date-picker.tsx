"use client";

import * as React from "react";
import { AlertCircle, Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { roRO } from "@/lib/date-locale";
import {
  type CalendarDate,
  dateToCalendarDate,
  parseCalendarDate,
} from "@/lib/bucharest-calendar";
import {
  type DateInputBounds,
  type DateInputInvalidReason,
  formatIsoToRomanianNumeric,
  isDateWithinBounds,
  parseRomanianNumericDate,
} from "@/lib/date-input";

interface DatePickerProps {
  value?: string | Date;
  onChange?: (date: string | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?: boolean;
  maxDate?: Date;
  minDate?: Date;
  id?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

function resolveIsoValue(value: string | Date | undefined): CalendarDate | undefined {
  if (!value) return undefined;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : dateToCalendarDate(value);
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    try {
      parseCalendarDate(value);
      return value;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

function getFormatErrorMessage(
  reason: DateInputInvalidReason,
  bounds?: DateInputBounds,
): string {
  switch (reason) {
    case "format":
      return "Introdu data în formatul ZZ.LL.AAAA (ex: 15.08.1990)";
    case "calendar":
      return "Data introdusă nu există în calendar";
    case "min":
      return bounds?.minDate && !Number.isNaN(bounds.minDate.getTime())
        ? `Data nu poate fi înainte de ${formatIsoToRomanianNumeric(dateToCalendarDate(bounds.minDate))}`
        : "Data este anterioară limitei permise";
    case "max":
      return bounds?.maxDate && !Number.isNaN(bounds.maxDate.getTime())
        ? `Data nu poate fi după ${formatIsoToRomanianNumeric(dateToCalendarDate(bounds.maxDate))}`
        : "Data depășește limita permisă";
    default: {
      const _exhaustive: never = reason;
      return _exhaustive;
    }
  }
}

export function DatePicker({
  value,
  onChange,
  disabled = false,
  className,
  error = false,
  maxDate,
  minDate,
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: DatePickerProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const formatErrorId = `${inputId}-format-error`;

  const isoValue = React.useMemo(() => resolveIsoValue(value), [value]);
  const dateValue = React.useMemo(
    () => (isoValue ? parseCalendarDate(isoValue) : undefined),
    [isoValue],
  );

  const [open, setOpen] = React.useState(false);
  const [text, setText] = React.useState<string>(() =>
    isoValue ? formatIsoToRomanianNumeric(isoValue) : "",
  );
  const [localError, setLocalError] = React.useState<string | null>(null);
  const [month, setMonth] = React.useState<Date | undefined>(() => dateValue ?? new Date());

  // Track commits originated here so controlled updates do not rewrite cursor position mid-typing.
  const lastCommittedIsoRef = React.useRef<CalendarDate | undefined>(isoValue);

  React.useEffect(() => {
    if (isoValue === lastCommittedIsoRef.current) {
      return;
    }
    lastCommittedIsoRef.current = isoValue;
    if (isoValue) {
      setText(formatIsoToRomanianNumeric(isoValue));
      setMonth(parseCalendarDate(isoValue));
      setLocalError(null);
    } else {
      setText("");
      setLocalError(null);
    }
  }, [isoValue]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextText = event.target.value;
    setText(nextText);
    if (localError !== null) {
      setLocalError(null);
    }

    if (nextText.trim().length === 0) {
      lastCommittedIsoRef.current = undefined;
      onChange?.(undefined);
      return;
    }

    const parsed = parseRomanianNumericDate(nextText, { minDate, maxDate });
    if (parsed.kind === "valid") {
      lastCommittedIsoRef.current = parsed.iso;
      setMonth(parsed.date);
      onChange?.(parsed.iso);
    } else if (lastCommittedIsoRef.current !== undefined) {
      lastCommittedIsoRef.current = undefined;
      onChange?.(undefined);
    }
  };

  const handleInputBlur = () => {
    const parsed = parseRomanianNumericDate(text, { minDate, maxDate });
    switch (parsed.kind) {
      case "empty":
        setLocalError(null);
        return;
      case "valid":
        setText(parsed.formatted);
        setLocalError(null);
        setMonth(parsed.date);
        lastCommittedIsoRef.current = parsed.iso;
        onChange?.(parsed.iso);
        return;
      case "invalid":
        setLocalError(getFormatErrorMessage(parsed.reason, { minDate, maxDate }));
        return;
      default: {
        const _exhaustive: never = parsed;
        return _exhaustive;
      }
    }
  };

  const handleCalendarSelect = (date: Date | undefined) => {
    if (!date) return;
    if (!isDateWithinBounds(date, { minDate, maxDate })) return;

    const isoString = dateToCalendarDate(date);
    lastCommittedIsoRef.current = isoString;
    setText(formatIsoToRomanianNumeric(isoString));
    setLocalError(null);
    setMonth(date);
    onChange?.(isoString);
    setOpen(false);
  };

  const hasCallerError = Boolean(ariaInvalid || error);
  const hasFormatError = localError !== null;
  const isInvalid = hasCallerError || hasFormatError;

  const describedByIds = [
    hasCallerError ? ariaDescribedBy : undefined,
    hasFormatError ? formatErrorId : undefined,
  ].filter(Boolean);
  const computedAriaDescribedBy =
    describedByIds.length > 0 ? describedByIds.join(" ") : undefined;

  return (
    <div className="space-y-1.5">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverAnchor asChild>
          <div className="relative flex w-full items-center">
            <input
              id={inputId}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="done"
              maxLength={10}
              value={text}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              placeholder="ZZ.LL.AAAA"
              disabled={disabled}
              aria-invalid={isInvalid}
              aria-describedby={computedAriaDescribedBy}
              className={cn(
                "h-11 min-h-[44px] w-full rounded-md border px-3 pr-12 text-base font-normal transition-[color,box-shadow] outline-none",
                "bg-[oklch(1_0_0_/_0.12)] border-[oklch(1_0_0_/_0.08)] text-white placeholder:text-muted-foreground",
                "hover:bg-[oklch(1_0_0_/_0.16)] hover:border-[oklch(1_0_0_/_0.12)]",
                "focus-visible:border-[oklch(0.6_0.28_300)] focus-visible:ring-[oklch(0.6_0.28_300_/_0.5)] focus-visible:ring-[3px]",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                isInvalid && "border-destructive ring-destructive/20",
                className,
              )}
            />
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={disabled}
                aria-label="Deschide calendarul"
                className="absolute right-0 top-1/2 -translate-y-1/2 h-11 w-11 min-h-[44px] min-w-[44px] text-white/75 hover:bg-white/10 hover:text-white focus-visible:ring-[oklch(0.6_0.28_300_/_0.5)]"
              >
                <CalendarIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
            </PopoverTrigger>
          </div>
        </PopoverAnchor>
        <PopoverContent
          className="w-auto overflow-hidden p-0 bg-[oklch(0.18_0.03_280_/_0.95)] border-[oklch(1_0_0_/_0.08)] backdrop-blur-xl"
          align="start"
        >
          <Calendar
            mode="single"
            selected={dateValue}
            captionLayout="dropdown"
            month={month}
            onMonthChange={setMonth}
            onSelect={handleCalendarSelect}
            locale={roRO}
            disabled={(date) => disabled || !isDateWithinBounds(date, { minDate, maxDate })}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      {localError && (
        <p
          id={formatErrorId}
          className="flex items-center gap-2 text-sm text-destructive"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{localError}</span>
        </p>
      )}
    </div>
  );
}
