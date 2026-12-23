import {
  parseTelemetryPayload,
  resolveToolFromPath,
  type ShareMethod,
  type TelemetryEventName,
  type TelemetryTool,
} from "@/lib/telemetry-schema";

const TELEMETRY_ENDPOINT = "/api/e";
const SEEN_STORAGE_KEY = "spirithub_seen_v1";
const GUIDE_REF_STORAGE_KEY = "spirithub_guide_ref";
const GUIDE_REF_TTL_MS = 15 * 60 * 1000;

export interface TrackTelemetryInput {
  event: TelemetryEventName;
  route?: string;
  tool: TelemetryTool;
  method?: ShareMethod;
}

function readAndMarkReturning(): boolean {
  try {
    const isReturning = window.localStorage.getItem(SEEN_STORAGE_KEY) === "1";
    window.localStorage.setItem(SEEN_STORAGE_KEY, "1");
    return isReturning;
  } catch {
    return false;
  }
}

export function trackTelemetryEvent(input: TrackTelemetryInput): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const payload = parseTelemetryPayload({
    event: input.event,
    route: input.route ?? window.location.pathname,
    tool: input.tool,
    method: input.method,
    is_returning: readAndMarkReturning(),
  });

  if (payload === null) {
    return false;
  }

  const serialized = JSON.stringify(payload);

  try {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function"
    ) {
      const sent = navigator.sendBeacon(
        TELEMETRY_ENDPOINT,
        new Blob([serialized], { type: "application/json" })
      );
      if (sent) {
        return true;
      }
    }
  } catch {
    // Fall through to keepalive fetch when sendBeacon is blocked.
  }

  if (typeof fetch === "function") {
    try {
      void fetch(TELEMETRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: serialized,
        keepalive: true,
      }).catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

export function recordGuideToToolClick(
  targetHref: string,
  sourceRoute?: string
): void {
  const tool = resolveToolFromPath(targetHref);
  if (tool === null) {
    return;
  }

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        GUIDE_REF_STORAGE_KEY,
        JSON.stringify({ tool, at: Date.now() })
      );
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }

  trackTelemetryEvent({
    event: "guide_to_tool_click",
    route: sourceRoute,
    tool,
  });
}

export function consumeGuideToToolRef(expectedTool: TelemetryTool): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const raw = window.sessionStorage.getItem(GUIDE_REF_STORAGE_KEY);
    if (!raw) {
      return false;
    }
    window.sessionStorage.removeItem(GUIDE_REF_STORAGE_KEY);

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return false;
    }

    const record = parsed;
    const tool = "tool" in record ? record.tool : undefined;
    const at = "at" in record ? record.at : undefined;

    if (tool !== expectedTool || typeof at !== "number" || !Number.isFinite(at)) {
      return false;
    }

    const ageMs = Date.now() - at;
    return ageMs >= 0 && ageMs < GUIDE_REF_TTL_MS;
  } catch {
    return false;
  }
}

export function trackSavedProfileUsed(
  tool: TelemetryTool,
  route?: string
): boolean {
  return trackTelemetryEvent({
    event: "saved_profile_used",
    route,
    tool,
  });
}
