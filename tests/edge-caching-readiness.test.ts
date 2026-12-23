import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import nextConfig from "../next.config";

const repoRoot = path.resolve(import.meta.dir, "..");

function readRepoFile(relativePath: string): string {
  return readFileSync(path.join(repoRoot, relativePath), "utf8");
}

function extractLinkOpeningTags(source: string): string[] {
  return source.match(/<Link\b[\s\S]*?>/g) ?? [];
}

describe("edge caching, canonical head, and prefetch readiness", () => {
  test("next.config.ts forces blocking head metadata via htmlLimitedBots", () => {
    expect(nextConfig.htmlLimitedBots).toBeInstanceOf(RegExp);
    expect(nextConfig.htmlLimitedBots?.test("Mozilla/5.0")).toBe(true);
    expect(nextConfig.htmlLimitedBots?.test("Googlebot/2.1")).toBe(true);
  });

  test("next.config.ts sets long-lived Cache-Control on static assets without caching ads.txt", async () => {
    const headerRules = (await nextConfig.headers?.()) ?? [];
    const expectedCacheControl =
      "public, max-age=2592000, stale-while-revalidate=86400";

    const cachedSources = [
      "/images/:path*",
      "/og-image.jpg",
      "/icon-192.png",
      "/icon-512.png",
    ];

    for (const source of cachedSources) {
      const rule = headerRules.find((entry) => entry.source === source);
      expect(rule).toBeDefined();
      expect(rule?.headers).toContainEqual({
        key: "Cache-Control",
        value: expectedCacheControl,
      });
    }

    const adsRule = headerRules.find((entry) => entry.source === "/ads.txt");
    expect(adsRule).toBeUndefined();

    const securityRule = headerRules.find((entry) => entry.source === "/(.*)");
    expect(securityRule?.headers).toContainEqual({
      key: "X-Frame-Options",
      value: "DENY",
    });
  });

  test("site header, legal footer, and homepage disable automatic Link prefetching", () => {
    const files = [
      "components/layout/site-header.tsx",
      "components/layout/legal-footer.tsx",
      "app/page.tsx",
    ];

    for (const file of files) {
      const linkTags = extractLinkOpeningTags(readRepoFile(file));
      expect(linkTags.length).toBeGreaterThan(0);
      for (const tag of linkTags) {
        expect(tag).toContain("prefetch={false}");
      }
    }
  });

  test("homepage hero heading wrapper paints immediately without animate-fade-in", () => {
    const homepage = readRepoFile("app/page.tsx");
    const heroMatch = homepage.match(
      /<div\s+className="([^"]*)"\s*>\s*<h1\b[\s\S]*?Energia Zilei/
    );

    expect(heroMatch).not.toBeNull();
    expect(heroMatch?.[1]).not.toContain("animate-fade-in");
  });
});
