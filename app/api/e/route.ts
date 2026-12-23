import {
  MAX_TELEMETRY_BYTES,
  parseTelemetryPayload,
} from "@/lib/telemetry-schema";

const ALLOWED_PRODUCTION_ORIGIN = "https://www.spirithub.ro";
const LOCAL_ORIGIN_PATTERN = /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i;
const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

function isAllowedOrigin(origin: string | null): boolean {
  if (origin === null) {
    return true;
  }
  return origin === ALLOWED_PRODUCTION_ORIGIN || LOCAL_ORIGIN_PATTERN.test(origin);
}

export async function POST(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request.headers.get("origin"))) {
    return new Response(null, { status: 403, headers: NO_STORE_HEADERS });
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_TELEMETRY_BYTES) {
      return new Response(null, { status: 413, headers: NO_STORE_HEADERS });
    }
  }

  const rawBytes = new Uint8Array(await request.arrayBuffer());
  if (rawBytes.byteLength > MAX_TELEMETRY_BYTES) {
    return new Response(null, { status: 413, headers: NO_STORE_HEADERS });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(new TextDecoder().decode(rawBytes));
  } catch {
    return new Response(null, { status: 400, headers: NO_STORE_HEADERS });
  }

  const payload = parseTelemetryPayload(parsedJson);
  if (payload === null) {
    return new Response(null, { status: 400, headers: NO_STORE_HEADERS });
  }

  console.info(
    JSON.stringify({
      severity: "INFO",
      type: "spirithub_funnel_event",
      ...payload,
    })
  );

  return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
}
