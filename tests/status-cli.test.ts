import { describe, expect, test } from "bun:test";
import {
  buildGscJwtClaims,
  computeCacheHitRate,
  formatHumanReport,
  parseEnvContent,
  parseFunnelSqlResponse,
  type StatusReport,
} from "../scripts/status";

describe("status CLI helpers", () => {
  test("parseEnvContent parses keys, comments, export prefix, and quotes", () => {
    const input = [
      "# comment",
      "",
      "CLOUDFLARE_API_TOKEN=abc-123",
      'QUOTED_DOUBLE="hello=world"',
      "QUOTED_SINGLE='single value'",
      "export EXPORTED_KEY=exported_val",
      "INVALID_LINE_WITHOUT_EQUALS",
      "   SPACED_KEY  =  trimmed  ",
    ].join("\n");

    expect(parseEnvContent(input)).toEqual({
      CLOUDFLARE_API_TOKEN: "abc-123",
      QUOTED_DOUBLE: "hello=world",
      QUOTED_SINGLE: "single value",
      EXPORTED_KEY: "exported_val",
      SPACED_KEY: "trimmed",
    });
  });

  test("buildGscJwtClaims constructs RS256 OAuth2 claims with 1h expiry", () => {
    const claims = buildGscJwtClaims(
      "reader@example.iam.gserviceaccount.com",
      1_700_000_000
    );

    expect(claims).toEqual({
      iss: "reader@example.iam.gserviceaccount.com",
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: 1_700_000_000,
      exp: 1_700_003_600,
    });
  });

  test("computeCacheHitRate handles zero, normal, and clamped values", () => {
    expect(computeCacheHitRate(0, 0)).toBe(0);
    expect(computeCacheHitRate(-10, 5)).toBe(0);
    expect(computeCacheHitRate(100, 0)).toBe(0);
    expect(computeCacheHitRate(1000, 853)).toBe(85.3);
    expect(computeCacheHitRate(3, 1)).toBe(33.33);
    expect(computeCacheHitRate(10, 15)).toBe(100);
  });

  test("formatHumanReport prints byte cache hit rate and Romania P75 immediately after global RUM P75", () => {
    const report: StatusReport = {
      generatedAt: "2026-12-23T09:00:00.000Z",
      days: 7,
      production: { ok: true, checks: [] },
      searchConsole: { status: "not_configured", hint: "hint" },
      cloudflare: {
        status: "ok",
        days: 7,
        zone: {
          requests: 1000,
          cachedRequests: 750,
          cacheHitRatePct: 75,
          bytes: 2_000_000,
          cachedBytes: 1_500_000,
          cacheByteHitRatePct: 75,
          uniques: 200,
        },
        webAnalytics: {
          visits: 300,
          pageviews: 450,
          topPaths: [{ path: "/", count: 200, visits: 150 }],
          p75: {
            fcpMs: 900,
            lcpMs: 1400,
            inpMs: 80,
            cls: 0.02,
            pageLoadTimeMs: 1600,
          },
          romaniaP75: {
            count: 250,
            fcpMs: 650,
            lcpMs: 1050,
            inpMs: 60,
            cls: 0.01,
          },
        },
      },
      funnel: {
        status: "ok",
        days: 7,
        dataset: "spirithub_events",
        totalEvents: 57,
        rows: [
          {
            event: "calc_complete",
            tool: "bioritm",
            count: 42,
            returningCount: 15,
          },
          {
            event: "share_click",
            tool: "calea-vietii",
            count: 15,
            returningCount: 6,
          },
        ],
      },
    };

    const output = formatHumanReport(report);
    const lines = output.split("\n");
    const zoneLine = lines.find((line) => line.includes("zone:"));
    const rumIdx = lines.findIndex((line) => line.includes("  rum:"));
    const rumRoIdx = lines.findIndex((line) => line.includes("  rum(RO):"));
    const funnelIdx = lines.findIndex((line) => line === "4. Funnel: ok");

    expect(zoneLine).toContain("bytesCached=75%");
    expect(rumIdx).toBeGreaterThan(-1);
    expect(rumRoIdx).toBe(rumIdx + 1);
    expect(lines[rumRoIdx]).toContain("samples=250");
    expect(lines[rumRoIdx]).toContain("FCP=650ms");
    expect(lines[rumRoIdx]).toContain("LCP=1050ms");
    expect(lines[rumRoIdx]).toContain("INP=60ms");
    expect(lines[rumRoIdx]).toContain("CLS=0.01");
    expect(funnelIdx).toBeGreaterThan(rumRoIdx);
    expect(lines[funnelIdx + 1]).toContain("dataset=spirithub_events total=57 (window=7d)");
    expect(lines[funnelIdx + 2]).toContain(
      "event: calc_complete tool=bioritm count=42 returning=15"
    );
  });

  test("parseFunnelSqlResponse parses Analytics Engine SQL JSON rows, no_data, and errors", () => {
    expect(
      parseFunnelSqlResponse(
        {
          data: [
            {
              event: "calc_complete",
              tool: "bioritm",
              count: "120",
              returning_count: "34",
            },
            {
              blob1: "guide_to_tool_click",
              blob3: "an-personal",
              count: 18,
              returningCount: 5,
            },
          ],
        },
        7,
        "spirithub_events"
      )
    ).toEqual({
      status: "ok",
      days: 7,
      dataset: "spirithub_events",
      totalEvents: 138,
      rows: [
        {
          event: "calc_complete",
          tool: "bioritm",
          count: 120,
          returningCount: 34,
        },
        {
          event: "guide_to_tool_click",
          tool: "an-personal",
          count: 18,
          returningCount: 5,
        },
      ],
    });

    expect(parseFunnelSqlResponse({ data: [] }, 7, "spirithub_events")).toEqual({
      status: "no_data",
      days: 7,
      dataset: "spirithub_events",
    });

    expect(
      parseFunnelSqlResponse(
        { errors: [{ message: "Table spirithub_events does not exist" }] },
        7,
        "spirithub_events"
      )
    ).toEqual({
      status: "no_data",
      days: 7,
      dataset: "spirithub_events",
    });

    expect(
      parseFunnelSqlResponse({ unexpected: true }, 7, "spirithub_events")
    ).toEqual({
      status: "error",
      error: "Missing data array in Cloudflare Analytics Engine SQL response",
    });
  });

  test("formatHumanReport prints no_data funnel state cleanly", () => {
    const report: StatusReport = {
      generatedAt: "2026-12-23T09:00:00.000Z",
      days: 7,
      production: { ok: true, checks: [] },
      searchConsole: { status: "not_configured", hint: "hint" },
      cloudflare: { status: "not_configured", hint: "hint" },
      funnel: {
        status: "no_data",
        days: 7,
        dataset: "spirithub_events",
      },
    };

    const output = formatHumanReport(report);
    expect(output).toContain("4. Funnel: no_data");
    expect(output).toContain("dataset=spirithub_events window=7d (no events recorded yet)");
  });
});
