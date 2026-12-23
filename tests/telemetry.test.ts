import { describe, expect, test } from "bun:test";
import { POST as postTelemetryFallback } from "@/app/api/e/route";
import {
  consumeGuideToToolRef,
  recordGuideToToolClick,
  trackSavedProfileUsed,
  trackTelemetryEvent,
} from "@/lib/telemetry";
import {
  MAX_TELEMETRY_BYTES,
  parseTelemetryPayload,
  resolveToolFromPath,
  resolveToolFromShareContentType,
  sanitizeTelemetryRoute,
  TELEMETRY_EVENTS,
  type TelemetryPayload,
} from "@/lib/telemetry-schema";
import {
  handleTelemetryRequest,
  type AnalyticsEngineDataPoint,
  type AnalyticsEngineDataset,
} from "@/workers/telemetry/src/index";

function createFakeAnalyticsDataset() {
  const points: AnalyticsEngineDataPoint[] = [];
  const dataset: AnalyticsEngineDataset = {
    writeDataPoint(event?: AnalyticsEngineDataPoint) {
      if (event) {
        points.push(event);
      }
    },
  };
  return { dataset, points };
}

describe("telemetry schema boundary validation", () => {
  test("accepts all 4 valid funnel events", () => {
    for (const event of TELEMETRY_EVENTS) {
      const input: TelemetryPayload =
        event === "share_click"
          ? {
              event,
              route: "/bioritm",
              tool: "bioritm",
              method: "copy",
              is_returning: true,
            }
          : {
              event,
              route: "/bioritm",
              tool: "bioritm",
              is_returning: false,
            };

      const parsed = parseTelemetryPayload(input);
      expect(parsed).toEqual(input);
    }
  });

  test("strips query strings, hashes, and extra PII fields", () => {
    const parsed = parseTelemetryPayload({
      event: "calc_complete",
      route: "  /numerologie/compatibilitate?name1=Ion&date1=1990-01-01#rezultat  ",
      tool: "compatibilitate",
      is_returning: true,
      birthDate: "1990-01-01",
      name: "Ion Popescu",
      email: "ion@example.com",
      userId: "user-123",
    });

    expect(parsed).toEqual({
      event: "calc_complete",
      route: "/numerologie/compatibilitate",
      tool: "compatibilitate",
      is_returning: true,
    });
    expect(Object.keys(parsed ?? {}).sort()).toEqual([
      "event",
      "is_returning",
      "route",
      "tool",
    ]);
  });

  test("rejects payloads over 512 bytes, invalid routes, and invalid enum values", () => {
    expect(sanitizeTelemetryRoute("")).toBeNull();
    expect(sanitizeTelemetryRoute("bioritm")).toBeNull();
    expect(sanitizeTelemetryRoute("/bioritm/<script>")).toBeNull();
    expect(sanitizeTelemetryRoute(`/${"a".repeat(81)}`)).toBeNull();
    expect(sanitizeTelemetryRoute("/bioritm?date=1990-01-01#top")).toBe("/bioritm");

    expect(parseTelemetryPayload(null)).toBeNull();
    expect(parseTelemetryPayload([])).toBeNull();
    expect(
      parseTelemetryPayload({
        event: "page_view",
        route: "/bioritm",
        tool: "bioritm",
        is_returning: false,
      })
    ).toBeNull();
    expect(
      parseTelemetryPayload({
        event: "calc_complete",
        route: "/bioritm",
        tool: "unknown-tool",
        is_returning: false,
      })
    ).toBeNull();
    expect(
      parseTelemetryPayload({
        event: "share_click",
        route: "/bioritm",
        tool: "bioritm",
        method: "email",
        is_returning: false,
      })
    ).toBeNull();
    expect(
      parseTelemetryPayload({
        event: "calc_complete",
        route: "/bioritm",
        tool: "bioritm",
        is_returning: "true",
      })
    ).toBeNull();

    const oversizedRoute = `/${"a".repeat(MAX_TELEMETRY_BYTES)}`;
    expect(
      parseTelemetryPayload({
        event: "calc_complete",
        route: oversizedRoute,
        tool: "bioritm",
        is_returning: false,
      })
    ).toBeNull();
  });

  test("rejects method on non-share events", () => {
    expect(
      parseTelemetryPayload({
        event: "calc_complete",
        route: "/bioritm",
        tool: "bioritm",
        method: "copy",
        is_returning: false,
      })
    ).toBeNull();

    expect(
      parseTelemetryPayload({
        event: "guide_to_tool_click",
        route: "/ghiduri/ce-este-bioritmul",
        tool: "bioritm",
        method: "native",
        is_returning: false,
      })
    ).toBeNull();

    expect(
      parseTelemetryPayload({
        event: "saved_profile_used",
        route: "/bioritm",
        tool: "bioritm",
        method: "image",
        is_returning: true,
      })
    ).toBeNull();
  });

  test("resolves tools from paths and share content types", () => {
    expect(resolveToolFromPath("/bioritm")).toBe("bioritm");
    expect(resolveToolFromPath("/bioritm/?date=1990-01-01")).toBe("bioritm");
    expect(resolveToolFromPath("/bioritm/compatibilitate#top")).toBe(
      "bioritm-compatibilitate"
    );
    expect(resolveToolFromPath("/bioritm/critice")).toBe("bioritm-critice");
    expect(resolveToolFromPath("/bioritm/energia-zilei")).toBe("energia-zilei");
    expect(resolveToolFromPath("/numerologie/calea-vietii")).toBe("calea-vietii");
    expect(resolveToolFromPath("/numerologie/an-personal")).toBe("an-personal");
    expect(resolveToolFromPath("/numerologie/nume-destin")).toBe("nume-destin");
    expect(resolveToolFromPath("/numerologie/compatibilitate")).toBe("compatibilitate");
    expect(resolveToolFromPath("/numerologie/numar-zilnic")).toBe("numar-zilnic");
    expect(resolveToolFromPath("/mesaj-zilnic")).toBe("mesaj-zilnic");
    expect(resolveToolFromPath("/ghiduri/ce-este-bioritmul")).toBeNull();
    expect(resolveToolFromPath("/toString")).toBeNull();

    expect(resolveToolFromShareContentType("calea-vietii")).toBe("calea-vietii");
    expect(resolveToolFromShareContentType("destin")).toBe("nume-destin");
    expect(resolveToolFromShareContentType("numar-zilnic")).toBe("numar-zilnic");
    expect(resolveToolFromShareContentType("compatibilitate")).toBe("compatibilitate");
    expect(resolveToolFromShareContentType("energia-zilei")).toBe("energia-zilei");
    expect(resolveToolFromShareContentType("mesaj-zilnic")).toBe("mesaj-zilnic");
    expect(resolveToolFromShareContentType("toString")).toBeNull();
  });
});

describe("Next.js fallback route /api/e", () => {
  test("returns 204 with Cache-Control: no-store and structured info log on valid payload", async () => {
    const logged: string[] = [];
    const originalInfo = console.info;
    console.info = (...args: unknown[]) => {
      logged.push(args.map(String).join(" "));
    };

    try {
      const response = await postTelemetryFallback(
        new Request("https://www.spirithub.ro/api/e", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "https://www.spirithub.ro",
          },
          body: JSON.stringify({
            event: "calc_complete",
            route: "/bioritm?date=1990-01-01",
            tool: "bioritm",
            is_returning: false,
            birthDate: "1990-01-01",
          }),
        })
      );

      expect(response.status).toBe(204);
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      expect(logged).toHaveLength(1);
      expect(JSON.parse(logged[0])).toEqual({
        severity: "INFO",
        type: "spirithub_funnel_event",
        event: "calc_complete",
        route: "/bioritm",
        tool: "bioritm",
        is_returning: false,
      });
    } finally {
      console.info = originalInfo;
    }
  });

  test("allows localhost Origin and rejects cross-origin with 403", async () => {
    const originalInfo = console.info;
    console.info = () => {};

    try {
      const localRes = await postTelemetryFallback(
        new Request("http://localhost:3000/api/e", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "http://localhost:3000",
          },
          body: JSON.stringify({
            event: "guide_to_tool_click",
            route: "/ghiduri/ce-este-bioritmul",
            tool: "bioritm",
            is_returning: true,
          }),
        })
      );
      expect(localRes.status).toBe(204);

      const crossOriginRes = await postTelemetryFallback(
        new Request("https://www.spirithub.ro/api/e", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "https://evil.example",
          },
          body: JSON.stringify({
            event: "calc_complete",
            route: "/bioritm",
            tool: "bioritm",
            is_returning: false,
          }),
        })
      );
      expect(crossOriginRes.status).toBe(403);
      expect(crossOriginRes.headers.get("Cache-Control")).toBe("no-store");
    } finally {
      console.info = originalInfo;
    }
  });

  test("returns 400 on bad JSON or invalid schema and 413 on >512 bytes", async () => {
    const badJson = await postTelemetryFallback(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        body: "{not-json",
      })
    );
    expect(badJson.status).toBe(400);

    const badSchema = await postTelemetryFallback(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        body: JSON.stringify({
          event: "calc_complete",
          route: "/bioritm",
          tool: "bioritm",
          method: "copy",
          is_returning: false,
        }),
      })
    );
    expect(badSchema.status).toBe(400);

    const tooLarge = await postTelemetryFallback(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        body: JSON.stringify({
          event: "calc_complete",
          route: "/bioritm",
          tool: "bioritm",
          is_returning: false,
          padding: "x".repeat(MAX_TELEMETRY_BYTES + 10),
        }),
      })
    );
    expect(tooLarge.status).toBe(413);
    expect(tooLarge.headers.get("Cache-Control")).toBe("no-store");
  });
});

describe("Cloudflare telemetry worker", () => {
  test("writes exact blobs, doubles, and indexes and returns 204", async () => {
    const { dataset, points } = createFakeAnalyticsDataset();

    const shareRes = await handleTelemetryRequest(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://www.spirithub.ro",
        },
        body: JSON.stringify({
          event: "share_click",
          route: "/numerologie/calea-vietii?date=1990-01-01",
          tool: "calea-vietii",
          method: "image",
          is_returning: true,
          name: "Should Be Stripped",
        }),
      }),
      { EVENTS: dataset }
    );

    expect(shareRes.status).toBe(204);
    expect(shareRes.headers.get("Cache-Control")).toBe("no-store");

    const calcRes = await handleTelemetryRequest(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        body: JSON.stringify({
          event: "calc_complete",
          route: "/bioritm",
          tool: "bioritm",
          is_returning: false,
        }),
      }),
      { EVENTS: dataset }
    );

    expect(calcRes.status).toBe(204);
    expect(points).toEqual([
      {
        blobs: ["share_click", "/numerologie/calea-vietii", "calea-vietii", "image"],
        doubles: [1],
        indexes: ["share_click"],
      },
      {
        blobs: ["calc_complete", "/bioritm", "bioritm", ""],
        doubles: [0],
        indexes: ["calc_complete"],
      },
    ]);
  });

  test("enforces 405 on GET, 403 on cross-origin, 413 on >512B, and 400 on invalid payload", async () => {
    const { dataset, points } = createFakeAnalyticsDataset();

    const getRes = await handleTelemetryRequest(
      new Request("https://www.spirithub.ro/api/e", { method: "GET" }),
      { EVENTS: dataset }
    );
    expect(getRes.status).toBe(405);

    const crossOriginRes = await handleTelemetryRequest(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        headers: { Origin: "https://evil.example" },
        body: JSON.stringify({
          event: "calc_complete",
          route: "/bioritm",
          tool: "bioritm",
          is_returning: false,
        }),
      }),
      { EVENTS: dataset }
    );
    expect(crossOriginRes.status).toBe(403);

    const oversizedRes = await handleTelemetryRequest(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        body: "a".repeat(MAX_TELEMETRY_BYTES + 1),
      }),
      { EVENTS: dataset }
    );
    expect(oversizedRes.status).toBe(413);

    const invalidPayloadRes = await handleTelemetryRequest(
      new Request("https://www.spirithub.ro/api/e", {
        method: "POST",
        body: JSON.stringify({
          event: "calc_complete",
          route: "/bioritm",
          tool: "bad-tool",
          is_returning: false,
        }),
      }),
      { EVENTS: dataset }
    );
    expect(invalidPayloadRes.status).toBe(400);

    expect(points).toHaveLength(0);
  });
});

describe("browser telemetry helper safety", () => {
  test("no-ops cleanly on the server without throwing", () => {
    expect(
      trackTelemetryEvent({
        event: "calc_complete",
        route: "/bioritm",
        tool: "bioritm",
      })
    ).toBe(false);
    expect(trackSavedProfileUsed("bioritm", "/bioritm")).toBe(false);
    expect(consumeGuideToToolRef("bioritm")).toBe(false);
    expect(() =>
      recordGuideToToolClick("/bioritm", "/ghiduri/ce-este-bioritmul")
    ).not.toThrow();
  });
});
