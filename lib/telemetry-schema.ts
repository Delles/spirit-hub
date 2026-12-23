export const MAX_TELEMETRY_BYTES = 512;

export const TELEMETRY_EVENTS = [
  "calc_complete",
  "share_click",
  "guide_to_tool_click",
  "saved_profile_used",
] as const;

export type TelemetryEventName = (typeof TELEMETRY_EVENTS)[number];

export const SHARE_METHODS = ["whatsapp", "copy", "image", "native"] as const;

export type ShareMethod = (typeof SHARE_METHODS)[number];

export const TELEMETRY_TOOLS = [
  "bioritm",
  "bioritm-compatibilitate",
  "bioritm-critice",
  "energia-zilei",
  "calea-vietii",
  "an-personal",
  "nume-destin",
  "compatibilitate",
  "numar-zilnic",
  "mesaj-zilnic",
] as const;

export type TelemetryTool = (typeof TELEMETRY_TOOLS)[number];

export interface TelemetryPayload {
  event: TelemetryEventName;
  route: string;
  tool: TelemetryTool;
  method?: ShareMethod;
  is_returning: boolean;
}

const MAX_ROUTE_LENGTH = 80;
const ROUTE_PATTERN = /^\/[a-z0-9\-\/]*$/i;

const PATH_TO_TOOL: Readonly<Record<string, TelemetryTool>> = {
  "/bioritm": "bioritm",
  "/bioritm/compatibilitate": "bioritm-compatibilitate",
  "/bioritm/critice": "bioritm-critice",
  "/bioritm/energia-zilei": "energia-zilei",
  "/numerologie/calea-vietii": "calea-vietii",
  "/numerologie/an-personal": "an-personal",
  "/numerologie/nume-destin": "nume-destin",
  "/numerologie/compatibilitate": "compatibilitate",
  "/numerologie/numar-zilnic": "numar-zilnic",
  "/mesaj-zilnic": "mesaj-zilnic",
};

const SHARE_CONTENT_TYPE_TO_TOOL: Readonly<Record<string, TelemetryTool>> = {
  "calea-vietii": "calea-vietii",
  destin: "nume-destin",
  "numar-zilnic": "numar-zilnic",
  compatibilitate: "compatibilitate",
  "energia-zilei": "energia-zilei",
  "mesaj-zilnic": "mesaj-zilnic",
};

const textEncoder = new TextEncoder();

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function isTelemetryEventName(value: unknown): value is TelemetryEventName {
  return (
    typeof value === "string" &&
    TELEMETRY_EVENTS.some((eventName) => eventName === value)
  );
}

function isTelemetryTool(value: unknown): value is TelemetryTool {
  return (
    typeof value === "string" &&
    TELEMETRY_TOOLS.some((toolName) => toolName === value)
  );
}

function isShareMethod(value: unknown): value is ShareMethod {
  return (
    typeof value === "string" &&
    SHARE_METHODS.some((methodName) => methodName === value)
  );
}

export function sanitizeTelemetryRoute(raw: string): string | null {
  const withoutQueryOrHash = raw.split(/[?#]/, 1)[0]?.trim() ?? "";
  if (
    withoutQueryOrHash.length === 0 ||
    withoutQueryOrHash.length > MAX_ROUTE_LENGTH ||
    !ROUTE_PATTERN.test(withoutQueryOrHash)
  ) {
    return null;
  }
  return withoutQueryOrHash;
}

export function parseTelemetryPayload(raw: unknown): TelemetryPayload | null {
  if (!isPlainObject(raw)) {
    return null;
  }

  if (!isTelemetryEventName(raw.event)) {
    return null;
  }

  if (!isTelemetryTool(raw.tool)) {
    return null;
  }

  if (typeof raw.route !== "string") {
    return null;
  }

  const route = sanitizeTelemetryRoute(raw.route);
  if (route === null) {
    return null;
  }

  if (typeof raw.is_returning !== "boolean") {
    return null;
  }

  let method: ShareMethod | undefined;
  if (raw.method !== undefined) {
    if (raw.event !== "share_click" || !isShareMethod(raw.method)) {
      return null;
    }
    method = raw.method;
  }

  const payload: TelemetryPayload =
    method !== undefined
      ? {
          event: raw.event,
          route,
          tool: raw.tool,
          method,
          is_returning: raw.is_returning,
        }
      : {
          event: raw.event,
          route,
          tool: raw.tool,
          is_returning: raw.is_returning,
        };

  if (textEncoder.encode(JSON.stringify(payload)).byteLength > MAX_TELEMETRY_BYTES) {
    return null;
  }

  return payload;
}

export function resolveToolFromPath(path: string): TelemetryTool | null {
  const sanitized = sanitizeTelemetryRoute(path);
  if (sanitized === null) {
    return null;
  }

  const normalized = sanitized.replace(/\/+$/, "").toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(PATH_TO_TOOL, normalized)) {
    return null;
  }

  return PATH_TO_TOOL[normalized] ?? null;
}

export function resolveToolFromShareContentType(
  contentType: string
): TelemetryTool | null {
  if (!Object.prototype.hasOwnProperty.call(SHARE_CONTENT_TYPE_TO_TOOL, contentType)) {
    return null;
  }
  return SHARE_CONTENT_TYPE_TO_TOOL[contentType] ?? null;
}
