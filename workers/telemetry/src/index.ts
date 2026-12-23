import {
  MAX_TELEMETRY_BYTES,
  parseTelemetryPayload,
} from "../../../lib/telemetry-schema";

export interface AnalyticsEngineDataPoint {
  blobs?: string[];
  doubles?: number[];
  indexes?: string[];
}

export interface AnalyticsEngineDataset {
  writeDataPoint(event?: AnalyticsEngineDataPoint): void;
}

export interface TelemetryWorkerEnv {
  EVENTS?: AnalyticsEngineDataset;
}

const ALLOWED_ORIGIN = "https://www.spirithub.ro";
const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function handleTelemetryRequest(
  request: Request,
  env: TelemetryWorkerEnv
): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(null, {
      status: 405,
      headers: { ...NO_STORE_HEADERS, Allow: "POST" },
    });
  }

  const origin = request.headers.get("origin");
  if (origin !== null && origin !== ALLOWED_ORIGIN) {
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

  env.EVENTS?.writeDataPoint({
    blobs: [payload.event, payload.route, payload.tool, payload.method ?? ""],
    doubles: [payload.is_returning ? 1 : 0],
    indexes: [payload.event],
  });

  return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
}

const worker = {
  fetch: handleTelemetryRequest,
};

export default worker;
