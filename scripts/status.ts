import { createSign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

const GSC_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GSC_SITE_URL =
  "https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Aspirithub.ro";
const GSC_AUTH_HINT =
  "Run: gcloud auth application-default login --scopes=https://www.googleapis.com/auth/webmasters.readonly,https://www.googleapis.com/auth/cloud-platform";

const DEFAULT_CF_ZONE_ID = "b13d899fa0d5a42855fcdfee97998d6c";
const DEFAULT_CF_ACCOUNT_ID = "88039e5230f74b9c7bb2dafa7b091a48";
const DEFAULT_CF_SITE_TAG = "e6bf2f31ee304ca794bb38487b86b46d";
const CF_GRAPHQL_URL = "https://api.cloudflare.com/client/v4/graphql";
const FUNNEL_DATASET = "spirithub_events";

const FETCH_TIMEOUT_MS = 10_000;

export interface GscJwtClaims {
  iss: string;
  scope: string;
  aud: string;
  iat: number;
  exp: number;
}

export interface EndpointCheck {
  name: string;
  url: string;
  expectedStatus: number;
  status: number | null;
  cfCacheStatus: string | null;
  ok: boolean;
  sitemapUrls?: number;
  error?: string;
}

export interface ProductionReport {
  ok: boolean;
  checks: EndpointCheck[];
}

export interface SearchAnalyticsTotals {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface SearchAnalyticsRow {
  key: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface SitemapStatus {
  path: string;
  lastSubmitted: string | null;
  isPending: boolean;
  warnings: number;
  errors: number;
}

export type SearchConsoleReport =
  | { status: "not_configured"; hint: string }
  | { status: "permission_denied"; hint: string }
  | { status: "error"; error: string }
  | {
      status: "ok";
      site: string;
      periods: {
        last7d: SearchAnalyticsTotals;
        last28d: SearchAnalyticsTotals;
      };
      topPages: SearchAnalyticsRow[];
      topQueries: SearchAnalyticsRow[];
      sitemaps: SitemapStatus[];
    };

export interface CloudflareTopPath {
  path: string;
  count: number;
  visits: number;
}

export interface CloudflareRomaniaP75 {
  count: number;
  fcpMs: number | null;
  lcpMs: number | null;
  inpMs: number | null;
  cls: number | null;
}

export type CloudflareReport =
  | { status: "not_configured"; hint: string }
  | { status: "error"; error: string }
  | {
      status: "ok";
      days: number;
      zone: {
        requests: number;
        cachedRequests: number;
        cacheHitRatePct: number;
        bytes: number;
        cachedBytes: number;
        cacheByteHitRatePct: number;
        uniques: number;
      };
      webAnalytics: {
        visits: number;
        pageviews: number;
        topPaths: CloudflareTopPath[];
        p75: {
          fcpMs: number | null;
          lcpMs: number | null;
          inpMs: number | null;
          cls: number | null;
          pageLoadTimeMs: number | null;
        };
        romaniaP75: CloudflareRomaniaP75;
      };
    };

export interface FunnelEventRow {
  event: string;
  tool: string;
  count: number;
  returningCount: number;
}

export type FunnelReport =
  | { status: "not_configured"; hint: string }
  | { status: "no_data"; days: number; dataset: string }
  | { status: "error"; error: string }
  | {
      status: "ok";
      days: number;
      dataset: string;
      totalEvents: number;
      rows: FunnelEventRow[];
    };

export interface StatusReport {
  generatedAt: string;
  days: number;
  production: ProductionReport;
  searchConsole: SearchConsoleReport;
  cloudflare: CloudflareReport;
  funnel: FunnelReport;
}

export function parseEnvContent(content: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;

    let key = line.slice(0, eqIndex).trim();
    if (key.startsWith("export ")) {
      key = key.slice(7).trim();
    }
    if (!key) continue;

    let value = line.slice(eqIndex + 1).trim();
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }

    result[key] = value;
  }
  return result;
}

function loadEnvLocal(cwd = process.cwd()): void {
  const envPath = path.join(cwd, ".env.local");
  if (!existsSync(envPath)) return;

  const parsed = parseEnvContent(readFileSync(envPath, "utf8"));
  for (const [key, value] of Object.entries(parsed)) {
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

export function buildGscJwtClaims(
  clientEmail: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): GscJwtClaims {
  return {
    iss: clientEmail,
    scope: GSC_SCOPE,
    aud: GOOGLE_TOKEN_URL,
    iat: nowSeconds,
    exp: nowSeconds + 3600,
  };
}

export function computeCacheHitRate(
  requests: number,
  cachedRequests: number
): number {
  if (
    !Number.isFinite(requests) ||
    !Number.isFinite(cachedRequests) ||
    requests <= 0 ||
    cachedRequests <= 0
  ) {
    return 0;
  }
  const pct = Math.min(100, (cachedRequests / requests) * 100);
  return Math.round(pct * 100) / 100;
}

function toMsFromMicros(value: unknown): number | null {
  const num = toNullableNumber(value);
  return num === null ? null : Math.round(num / 1000);
}

function toUtcDateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function daysAgoDate(days: number, from = new Date()): Date {
  return new Date(from.getTime() - days * 86_400_000);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function toNullableNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

interface EndpointTarget {
  name: string;
  url: string;
  expectedStatus: number;
  redirect?: RequestRedirect;
  countSitemapLocs?: boolean;
}

const PRODUCTION_TARGETS: readonly EndpointTarget[] = [
  {
    name: "sitemap",
    url: "https://www.spirithub.ro/sitemap.xml",
    expectedStatus: 200,
    countSitemapLocs: true,
  },
  {
    name: "health",
    url: "https://www.spirithub.ro/api/health",
    expectedStatus: 200,
  },
  {
    name: "ads.txt",
    url: "https://www.spirithub.ro/ads.txt",
    expectedStatus: 200,
  },
  {
    name: "robots.txt",
    url: "https://www.spirithub.ro/robots.txt",
    expectedStatus: 200,
  },
  {
    name: "home",
    url: "https://www.spirithub.ro/",
    expectedStatus: 200,
  },
  {
    name: "apex-redirect",
    url: "https://spirithub.ro/",
    expectedStatus: 301,
    redirect: "manual",
  },
];

async function checkEndpoint(target: EndpointTarget): Promise<EndpointCheck> {
  try {
    const response = await fetch(target.url, {
      redirect: target.redirect ?? "follow",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    const cfCacheStatus = response.headers.get("cf-cache-status");

    if (target.countSitemapLocs) {
      const body = await response.text();
      const sitemapUrls = (body.match(/<loc>/g) ?? []).length;
      return {
        name: target.name,
        url: target.url,
        expectedStatus: target.expectedStatus,
        status: response.status,
        cfCacheStatus,
        ok: response.status === target.expectedStatus && sitemapUrls > 0,
        sitemapUrls,
      };
    }

    await response.body?.cancel();
    return {
      name: target.name,
      url: target.url,
      expectedStatus: target.expectedStatus,
      status: response.status,
      cfCacheStatus,
      ok: response.status === target.expectedStatus,
    };
  } catch (error) {
    return {
      name: target.name,
      url: target.url,
      expectedStatus: target.expectedStatus,
      status: null,
      cfCacheStatus: null,
      ok: false,
      error: toErrorMessage(error),
    };
  }
}

async function checkProduction(): Promise<ProductionReport> {
  const checks = await Promise.all(PRODUCTION_TARGETS.map(checkEndpoint));
  return {
    ok: checks.every((check) => check.ok),
    checks,
  };
}

function signGscJwt(clientEmail: string, privateKey: string): string {
  const header = Buffer.from(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  ).toString("base64url");
  const claims = Buffer.from(
    JSON.stringify(buildGscJwtClaims(clientEmail))
  ).toString("base64url");
  const signingInput = `${header}.${claims}`;

  const signature = createSign("RSA-SHA256")
    .update(signingInput)
    .end()
    .sign(privateKey, "base64url");

  return `${signingInput}.${signature}`;
}

async function postGoogleToken(params: Record<string, string>): Promise<string> {
  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params).toString(),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  const payload: unknown = await response.json();
  if (!response.ok || !isRecord(payload) || typeof payload.access_token !== "string") {
    throw new Error(`Google OAuth token exchange failed (HTTP ${response.status})`);
  }

  return payload.access_token;
}

async function exchangeGscToken(
  clientEmail: string,
  privateKey: string
): Promise<string> {
  const assertion = signGscJwt(clientEmail, privateKey);
  return postGoogleToken({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });
}

async function exchangeAuthorizedUserToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string
): Promise<string> {
  return postGoogleToken({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });
}

function getGscCredentialCandidates(): string[] {
  const candidates: string[] = [];
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    candidates.push(process.env.GOOGLE_APPLICATION_CREDENTIALS);
  }
  if (process.env.APPDATA) {
    candidates.push(
      path.join(process.env.APPDATA, "gcloud", "application_default_credentials.json")
    );
  }
  candidates.push(
    path.join(homedir(), ".config", "gcloud", "application_default_credentials.json")
  );
  if (process.env.GSC_SERVICE_ACCOUNT_KEY_PATH) {
    candidates.push(process.env.GSC_SERVICE_ACCOUNT_KEY_PATH);
  }
  candidates.push(path.join(process.cwd(), ".secrets", "gsc-service-account.json"));
  return candidates;
}

async function resolveGscAccessToken(rawCreds: unknown): Promise<string> {
  if (!isRecord(rawCreds)) {
    throw new Error("Invalid Google credentials JSON");
  }

  if (
    typeof rawCreds.client_id === "string" &&
    typeof rawCreds.client_secret === "string" &&
    typeof rawCreds.refresh_token === "string"
  ) {
    return exchangeAuthorizedUserToken(
      rawCreds.client_id,
      rawCreds.client_secret,
      rawCreds.refresh_token
    );
  }

  if (
    typeof rawCreds.client_email === "string" &&
    typeof rawCreds.private_key === "string"
  ) {
    return exchangeGscToken(rawCreds.client_email, rawCreds.private_key);
  }

  throw new Error(
    "Unsupported Google credentials JSON: expected authorized_user or service_account fields"
  );
}

class HttpStatusError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
  }
}

async function queryGscAnalytics(
  accessToken: string,
  body: Record<string, unknown>
): Promise<unknown[]> {
  const response = await fetch(`${GSC_SITE_URL}/searchAnalytics/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "x-goog-user-project":
        process.env.GCP_PROJECT_ID ?? "gen-lang-client-0488321484",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new HttpStatusError(
      response.status,
      `GSC searchAnalytics failed (HTTP ${response.status})`
    );
  }

  const payload: unknown = await response.json();
  if (!isRecord(payload) || !Array.isArray(payload.rows)) {
    return [];
  }
  return payload.rows;
}

function parseAnalyticsTotals(rows: unknown[]): SearchAnalyticsTotals {
  const first = rows[0];
  if (!isRecord(first)) {
    return { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  }
  return {
    clicks: toNumber(first.clicks),
    impressions: toNumber(first.impressions),
    ctr: Math.round(toNumber(first.ctr) * 10000) / 100,
    position: Math.round(toNumber(first.position) * 100) / 100,
  };
}

function parseAnalyticsRows(rows: unknown[]): SearchAnalyticsRow[] {
  return rows.flatMap((row) => {
    if (!isRecord(row)) return [];
    const keys = Array.isArray(row.keys) ? row.keys : [];
    const key = typeof keys[0] === "string" ? keys[0] : "";
    return [
      {
        key,
        clicks: toNumber(row.clicks),
        impressions: toNumber(row.impressions),
        ctr: Math.round(toNumber(row.ctr) * 10000) / 100,
        position: Math.round(toNumber(row.position) * 100) / 100,
      },
    ];
  });
}

async function fetchGscSitemaps(accessToken: string): Promise<SitemapStatus[]> {
  const response = await fetch(`${GSC_SITE_URL}/sitemaps`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "x-goog-user-project":
        process.env.GCP_PROJECT_ID ?? "gen-lang-client-0488321484",
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new HttpStatusError(
      response.status,
      `GSC sitemaps failed (HTTP ${response.status})`
    );
  }

  const payload: unknown = await response.json();
  if (!isRecord(payload) || !Array.isArray(payload.sitemap)) {
    return [];
  }

  return payload.sitemap.flatMap((entry) => {
    if (!isRecord(entry)) return [];
    return [
      {
        path: typeof entry.path === "string" ? entry.path : "",
        lastSubmitted:
          typeof entry.lastSubmitted === "string" ? entry.lastSubmitted : null,
        isPending: entry.isPending === true,
        warnings: Number(entry.warnings ?? 0) || 0,
        errors: Number(entry.errors ?? 0) || 0,
      },
    ];
  });
}

async function checkSearchConsole(): Promise<SearchConsoleReport> {
  const keyPath = getGscCredentialCandidates().find((candidate) =>
    existsSync(candidate)
  );

  if (!keyPath) {
    return {
      status: "not_configured",
      hint: GSC_AUTH_HINT,
    };
  }

  try {
    const rawKey: unknown = JSON.parse(readFileSync(keyPath, "utf8"));
    const accessToken = await resolveGscAccessToken(rawKey);

    const endDate = toUtcDateString(new Date());
    const start7d = toUtcDateString(daysAgoDate(7));
    const start28d = toUtcDateString(daysAgoDate(28));

    const [rows7d, rows28d, pageRows, queryRows, sitemaps] = await Promise.all([
      queryGscAnalytics(accessToken, { startDate: start7d, endDate }),
      queryGscAnalytics(accessToken, { startDate: start28d, endDate }),
      queryGscAnalytics(accessToken, {
        startDate: start7d,
        endDate,
        dimensions: ["page"],
        rowLimit: 5,
      }),
      queryGscAnalytics(accessToken, {
        startDate: start7d,
        endDate,
        dimensions: ["query"],
        rowLimit: 5,
      }),
      fetchGscSitemaps(accessToken),
    ]);

    return {
      status: "ok",
      site: "sc-domain:spirithub.ro",
      periods: {
        last7d: parseAnalyticsTotals(rows7d),
        last28d: parseAnalyticsTotals(rows28d),
      },
      topPages: parseAnalyticsRows(pageRows),
      topQueries: parseAnalyticsRows(queryRows),
      sitemaps,
    };
  } catch (error) {
    if (error instanceof HttpStatusError && error.status === 403) {
      return {
        status: "permission_denied",
        hint: GSC_AUTH_HINT,
      };
    }
    return {
      status: "error",
      error: toErrorMessage(error),
    };
  }
}

const CLOUDFLARE_QUERY = `
query SpiritHubStatus(
  $zoneTag: String!
  $accountTag: String!
  $siteTag: String!
  $startDate: Date!
  $endDate: Date!
  $startIso: Time!
  $endIso: Time!
) {
  viewer {
    zones(filter: { zoneTag: $zoneTag }) {
      httpRequests1dGroups(
        filter: { date_geq: $startDate, date_leq: $endDate }
        limit: 100
      ) {
        sum {
          requests
          cachedRequests
          bytes
          cachedBytes
        }
        uniq {
          uniques
        }
      }
    }
    accounts(filter: { accountTag: $accountTag }) {
      rumSummary: rumPageloadEventsAdaptiveGroups(
        filter: {
          AND: [
            { siteTag: $siteTag }
            { datetime_geq: $startIso }
            { datetime_leq: $endIso }
          ]
        }
        limit: 1
      ) {
        count
        sum {
          visits
        }
      }
      rumTopPaths: rumPageloadEventsAdaptiveGroups(
        filter: {
          AND: [
            { siteTag: $siteTag }
            { datetime_geq: $startIso }
            { datetime_leq: $endIso }
          ]
        }
        limit: 5
        orderBy: [count_DESC]
      ) {
        count
        sum {
          visits
        }
        dimensions {
          requestPath
        }
      }
      rumVitals: rumWebVitalsEventsAdaptiveGroups(
        filter: {
          AND: [
            { siteTag: $siteTag }
            { datetime_geq: $startIso }
            { datetime_leq: $endIso }
          ]
        }
        limit: 1
      ) {
        quantiles {
          firstContentfulPaintP75
          largestContentfulPaintP75
          interactionToNextPaintP75
          cumulativeLayoutShiftP75
        }
      }
      rumVitalsRo: rumWebVitalsEventsAdaptiveGroups(
        filter: {
          AND: [
            { siteTag: $siteTag }
            { datetime_geq: $startIso }
            { datetime_leq: $endIso }
            { countryName: "RO" }
          ]
        }
        limit: 1
      ) {
        count
        quantiles {
          firstContentfulPaintP75
          largestContentfulPaintP75
          interactionToNextPaintP75
          cumulativeLayoutShiftP75
        }
      }
      rumPerf: rumPerformanceEventsAdaptiveGroups(
        filter: {
          AND: [
            { siteTag: $siteTag }
            { datetime_geq: $startIso }
            { datetime_leq: $endIso }
          ]
        }
        limit: 1
      ) {
        quantiles {
          pageLoadTimeP75
        }
      }
    }
  }
}
`;

async function checkCloudflare(days: number): Promise<CloudflareReport> {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token) {
    return {
      status: "not_configured",
      hint: "Set CLOUDFLARE_API_TOKEN in .env.local",
    };
  }

  const zoneTag = process.env.CLOUDFLARE_ZONE_ID ?? DEFAULT_CF_ZONE_ID;
  const accountTag = process.env.CLOUDFLARE_ACCOUNT_ID ?? DEFAULT_CF_ACCOUNT_ID;
  const siteTag = process.env.CLOUDFLARE_SITE_TAG ?? DEFAULT_CF_SITE_TAG;

  const now = new Date();
  const start = daysAgoDate(days, now);

  try {
    const response = await fetch(CF_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: CLOUDFLARE_QUERY,
        variables: {
          zoneTag,
          accountTag,
          siteTag,
          startDate: toUtcDateString(start),
          endDate: toUtcDateString(now),
          startIso: start.toISOString(),
          endIso: now.toISOString(),
        },
      }),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });

    const payload: unknown = await response.json();
    if (!response.ok || !isRecord(payload)) {
      return {
        status: "error",
        error: `Cloudflare GraphQL failed (HTTP ${response.status})`,
      };
    }

    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      const firstErr = payload.errors[0];
      const msg =
        isRecord(firstErr) && typeof firstErr.message === "string"
          ? firstErr.message
          : "Unknown Cloudflare GraphQL error";
      return { status: "error", error: msg };
    }

    const viewer = isRecord(payload.data) && isRecord(payload.data.viewer)
      ? payload.data.viewer
      : null;
    if (!viewer) {
      return { status: "error", error: "Missing viewer in Cloudflare response" };
    }

    const zones = Array.isArray(viewer.zones) ? viewer.zones : [];
    const zoneNode = isRecord(zones[0]) ? zones[0] : null;
    const httpGroups =
      zoneNode && Array.isArray(zoneNode.httpRequests1dGroups)
        ? zoneNode.httpRequests1dGroups
        : [];

    let requests = 0;
    let cachedRequests = 0;
    let bytes = 0;
    let cachedBytes = 0;
    let uniques = 0;

    for (const group of httpGroups) {
      if (!isRecord(group)) continue;
      if (isRecord(group.sum)) {
        requests += toNumber(group.sum.requests);
        cachedRequests += toNumber(group.sum.cachedRequests);
        bytes += toNumber(group.sum.bytes);
        cachedBytes += toNumber(group.sum.cachedBytes);
      }
      if (isRecord(group.uniq)) {
        uniques += toNumber(group.uniq.uniques);
      }
    }

    const accounts = Array.isArray(viewer.accounts) ? viewer.accounts : [];
    const accountNode = isRecord(accounts[0]) ? accounts[0] : null;
    const rumSummaryList =
      accountNode && Array.isArray(accountNode.rumSummary)
        ? accountNode.rumSummary
        : [];
    const rumSummary = isRecord(rumSummaryList[0]) ? rumSummaryList[0] : null;
    const rumSum = rumSummary && isRecord(rumSummary.sum) ? rumSummary.sum : null;

    const rumVitalsList =
      accountNode && Array.isArray(accountNode.rumVitals)
        ? accountNode.rumVitals
        : [];
    const rumVitals = isRecord(rumVitalsList[0]) ? rumVitalsList[0] : null;
    const vitalsQuantiles =
      rumVitals && isRecord(rumVitals.quantiles) ? rumVitals.quantiles : null;

    const rumVitalsRoList =
      accountNode && Array.isArray(accountNode.rumVitalsRo)
        ? accountNode.rumVitalsRo
        : [];
    const rumVitalsRo = isRecord(rumVitalsRoList[0]) ? rumVitalsRoList[0] : null;
    const vitalsRoQuantiles =
      rumVitalsRo && isRecord(rumVitalsRo.quantiles)
        ? rumVitalsRo.quantiles
        : null;

    const rumPerfList =
      accountNode && Array.isArray(accountNode.rumPerf)
        ? accountNode.rumPerf
        : [];
    const rumPerf = isRecord(rumPerfList[0]) ? rumPerfList[0] : null;
    const perfQuantiles =
      rumPerf && isRecord(rumPerf.quantiles) ? rumPerf.quantiles : null;

    const topPathsRaw =
      accountNode && Array.isArray(accountNode.rumTopPaths)
        ? accountNode.rumTopPaths
        : [];
    const topPaths: CloudflareTopPath[] = topPathsRaw.flatMap((entry) => {
      if (!isRecord(entry)) return [];
      const dims = isRecord(entry.dimensions) ? entry.dimensions : null;
      const sum = isRecord(entry.sum) ? entry.sum : null;
      return [
        {
          path:
            dims && typeof dims.requestPath === "string"
              ? dims.requestPath
              : "(unknown)",
          count: toNumber(entry.count),
          visits: sum ? toNumber(sum.visits) : 0,
        },
      ];
    });

    return {
      status: "ok",
      days,
      zone: {
        requests,
        cachedRequests,
        cacheHitRatePct: computeCacheHitRate(requests, cachedRequests),
        bytes,
        cachedBytes,
        cacheByteHitRatePct: computeCacheHitRate(bytes, cachedBytes),
        uniques,
      },
      webAnalytics: {
        visits: rumSum ? toNumber(rumSum.visits) : 0,
        pageviews: rumSummary ? toNumber(rumSummary.count) : 0,
        topPaths,
        p75: {
          fcpMs: toMsFromMicros(vitalsQuantiles?.firstContentfulPaintP75),
          lcpMs: toMsFromMicros(vitalsQuantiles?.largestContentfulPaintP75),
          inpMs: toMsFromMicros(vitalsQuantiles?.interactionToNextPaintP75),
          cls: toNullableNumber(vitalsQuantiles?.cumulativeLayoutShiftP75),
          pageLoadTimeMs: toMsFromMicros(perfQuantiles?.pageLoadTimeP75),
        },
        romaniaP75: {
          count: rumVitalsRo ? toNumber(rumVitalsRo.count) : 0,
          fcpMs: toMsFromMicros(vitalsRoQuantiles?.firstContentfulPaintP75),
          lcpMs: toMsFromMicros(vitalsRoQuantiles?.largestContentfulPaintP75),
          inpMs: toMsFromMicros(vitalsRoQuantiles?.interactionToNextPaintP75),
          cls: toNullableNumber(vitalsRoQuantiles?.cumulativeLayoutShiftP75),
        },
      },
    };
  } catch (error) {
    return {
      status: "error",
      error: toErrorMessage(error),
    };
  }
}

const MISSING_DATASET_PATTERN =
  /does not exist|unknown table|table .* not found|no such table|not found/i;

function toFiniteCount(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.max(0, Math.round(value));
  }
  if (typeof value === "string" && value.trim().length > 0) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return Math.max(0, Math.round(parsed));
    }
  }
  return 0;
}

export function parseFunnelSqlResponse(
  raw: unknown,
  days: number,
  dataset: string
): FunnelReport {
  if (!isRecord(raw)) {
    return {
      status: "error",
      error: "Invalid Cloudflare Analytics Engine SQL response",
    };
  }

  if (Array.isArray(raw.errors) && raw.errors.length > 0) {
    const firstErr = raw.errors[0];
    const message =
      isRecord(firstErr) && typeof firstErr.message === "string"
        ? firstErr.message
        : "Unknown Cloudflare Analytics Engine SQL error";
    if (MISSING_DATASET_PATTERN.test(message)) {
      return { status: "no_data", days, dataset };
    }
    return { status: "error", error: message };
  }

  if (!Array.isArray(raw.data)) {
    return {
      status: "error",
      error: "Missing data array in Cloudflare Analytics Engine SQL response",
    };
  }

  const rows: FunnelEventRow[] = raw.data.flatMap((entry) => {
    if (!isRecord(entry)) return [];
    const event =
      typeof entry.event === "string"
        ? entry.event
        : typeof entry.blob1 === "string"
          ? entry.blob1
          : "";
    const tool =
      typeof entry.tool === "string"
        ? entry.tool
        : typeof entry.blob3 === "string"
          ? entry.blob3
          : "";
    if (!event) return [];
    return [
      {
        event,
        tool,
        count: toFiniteCount(entry.count),
        returningCount: toFiniteCount(
          entry.returning_count ?? entry.returningCount
        ),
      },
    ];
  });

  if (rows.length === 0) {
    return { status: "no_data", days, dataset };
  }

  const totalEvents = rows.reduce((sum, row) => sum + row.count, 0);
  return {
    status: "ok",
    days,
    dataset,
    totalEvents,
    rows,
  };
}

async function checkFunnel(days: number): Promise<FunnelReport> {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token) {
    return {
      status: "not_configured",
      hint: "Set CLOUDFLARE_API_TOKEN in .env.local",
    };
  }

  const accountTag = process.env.CLOUDFLARE_ACCOUNT_ID ?? DEFAULT_CF_ACCOUNT_ID;
  const sql = [
    "SELECT",
    "  blob1 AS event,",
    "  blob3 AS tool,",
    "  SUM(_sample_interval) AS count,",
    "  SUM(double1 * _sample_interval) AS returning_count",
    `FROM ${FUNNEL_DATASET}`,
    `WHERE timestamp >= NOW() - INTERVAL '${days}' DAY`,
    "GROUP BY blob1, blob3",
    "ORDER BY count DESC",
    "FORMAT JSON",
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountTag}/analytics_engine/sql`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: sql,
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      }
    );

    const bodyText = await response.text();
    if (!response.ok) {
      if (response.status === 404 || MISSING_DATASET_PATTERN.test(bodyText)) {
        return { status: "no_data", days, dataset: FUNNEL_DATASET };
      }
      return {
        status: "error",
        error: `Cloudflare Analytics Engine SQL failed (HTTP ${response.status})`,
      };
    }

    const parsed: unknown = JSON.parse(bodyText);
    return parseFunnelSqlResponse(parsed, days, FUNNEL_DATASET);
  } catch (error) {
    return {
      status: "error",
      error: toErrorMessage(error),
    };
  }
}

export async function runStatusCheck(days = 7): Promise<StatusReport> {
  loadEnvLocal();
  const [production, searchConsole, cloudflare, funnel] = await Promise.all([
    checkProduction(),
    checkSearchConsole(),
    checkCloudflare(days),
    checkFunnel(days),
  ]);

  return {
    generatedAt: new Date().toISOString(),
    days,
    production,
    searchConsole,
    cloudflare,
    funnel,
  };
}

export function formatHumanReport(report: StatusReport): string {
  const lines: string[] = [];
  lines.push(`SpiritHub.ro Status (${report.generatedAt}, window=${report.days}d)`);
  lines.push("");

  lines.push(`1. Production: ${report.production.ok ? "OK" : "FAILED"}`);
  for (const check of report.production.checks) {
    const statusText = check.status !== null ? String(check.status) : "ERR";
    const cacheText = check.cfCacheStatus ? ` cf=${check.cfCacheStatus}` : "";
    const extra =
      check.sitemapUrls !== undefined ? ` locs=${check.sitemapUrls}` : "";
    const err = check.error ? ` error=${check.error}` : "";
    lines.push(
      `  [${check.ok ? "PASS" : "FAIL"}] ${check.name} ${statusText} (expected ${check.expectedStatus})${cacheText}${extra}${err}`
    );
  }
  lines.push("");

  lines.push(`2. Search Console: ${report.searchConsole.status}`);
  if (
    report.searchConsole.status === "not_configured" ||
    report.searchConsole.status === "permission_denied"
  ) {
    lines.push(`  hint: ${report.searchConsole.hint}`);
  } else if (report.searchConsole.status === "error") {
    lines.push(`  error: ${report.searchConsole.error}`);
  } else {
    const { last7d, last28d } = report.searchConsole.periods;
    lines.push(
      `  7d: clicks=${last7d.clicks} impressions=${last7d.impressions} ctr=${last7d.ctr}% pos=${last7d.position}`
    );
    lines.push(
      `  28d: clicks=${last28d.clicks} impressions=${last28d.impressions} ctr=${last28d.ctr}% pos=${last28d.position}`
    );
    lines.push(`  sitemaps: ${report.searchConsole.sitemaps.length}`);
    for (const row of report.searchConsole.topPages) {
      lines.push(`  page: ${row.key} (clicks=${row.clicks}, imp=${row.impressions})`);
    }
    for (const row of report.searchConsole.topQueries) {
      lines.push(`  query: ${row.key} (clicks=${row.clicks}, imp=${row.impressions})`);
    }
  }
  lines.push("");

  lines.push(`3. Cloudflare: ${report.cloudflare.status}`);
  if (report.cloudflare.status === "not_configured") {
    lines.push(`  hint: ${report.cloudflare.hint}`);
  } else if (report.cloudflare.status === "error") {
    lines.push(`  error: ${report.cloudflare.error}`);
  } else {
    const { zone, webAnalytics } = report.cloudflare;
    lines.push(
      `  zone: requests=${zone.requests} cached=${zone.cachedRequests} (${zone.cacheHitRatePct}%) bytesCached=${zone.cacheByteHitRatePct}% uniques=${zone.uniques}`
    );
    lines.push(
      `  rum: visits=${webAnalytics.visits} pageviews=${webAnalytics.pageviews} P75(FCP=${webAnalytics.p75.fcpMs}ms, LCP=${webAnalytics.p75.lcpMs}ms, INP=${webAnalytics.p75.inpMs}ms, CLS=${webAnalytics.p75.cls}, Load=${webAnalytics.p75.pageLoadTimeMs}ms)`
    );
    lines.push(
      `  rum(RO): samples=${webAnalytics.romaniaP75.count} P75(FCP=${webAnalytics.romaniaP75.fcpMs}ms, LCP=${webAnalytics.romaniaP75.lcpMs}ms, INP=${webAnalytics.romaniaP75.inpMs}ms, CLS=${webAnalytics.romaniaP75.cls})`
    );
    for (const item of webAnalytics.topPaths) {
      lines.push(`  path: ${item.path} (count=${item.count}, visits=${item.visits})`);
    }
  }
  lines.push("");

  lines.push(`4. Funnel: ${report.funnel.status}`);
  if (report.funnel.status === "not_configured") {
    lines.push(`  hint: ${report.funnel.hint}`);
  } else if (report.funnel.status === "no_data") {
    lines.push(
      `  dataset=${report.funnel.dataset} window=${report.funnel.days}d (no events recorded yet)`
    );
  } else if (report.funnel.status === "error") {
    lines.push(`  error: ${report.funnel.error}`);
  } else {
    lines.push(
      `  dataset=${report.funnel.dataset} total=${report.funnel.totalEvents} (window=${report.funnel.days}d)`
    );
    for (const row of report.funnel.rows) {
      lines.push(
        `  event: ${row.event} tool=${row.tool} count=${row.count} returning=${row.returningCount}`
      );
    }
  }

  return lines.join("\n");
}

function parseCliArgs(argv: string[]): { json: boolean; days: number } {
  let json = false;
  let days = 7;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--json") {
      json = true;
    } else if (arg === "--days") {
      const next = argv[i + 1];
      const parsed = next ? Number(next) : NaN;
      if (!Number.isInteger(parsed) || parsed <= 0) {
        throw new Error("--days requires a positive integer");
      }
      days = parsed;
      i += 1;
    }
  }

  return { json, days };
}

if (import.meta.main) {
  const { json, days } = parseCliArgs(process.argv.slice(2));
  const report = await runStatusCheck(days);
  console.log(json ? JSON.stringify(report, null, 2) : formatHumanReport(report));
  process.exit(report.production.ok ? 0 : 1);
}
