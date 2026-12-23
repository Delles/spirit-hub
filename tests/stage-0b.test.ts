import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { generateWebApplicationJsonLd } from "@/components/shared/json-ld";
import { getGuideBySlug } from "@/data/guides";
import { addCalendarDays, isWithinCalendarDayWindow } from "@/lib/bucharest-calendar";
import { GET as getEnergiaZileiOg } from "@/app/api/og/energia-zilei/[date]/route";

const ROOT = resolve(import.meta.dir, "..");

function readRepoFile(relativePath: string): string {
  return readFileSync(resolve(ROOT, relativePath), "utf8");
}

const CALCULATOR_PAGES = [
  {
    file: "app/bioritm/page.tsx",
    url: "https://www.spirithub.ro/bioritm",
  },
  {
    file: "app/bioritm/compatibilitate/page.tsx",
    url: "https://www.spirithub.ro/bioritm/compatibilitate",
  },
  {
    file: "app/bioritm/critice/page.tsx",
    url: "https://www.spirithub.ro/bioritm/critice",
  },
  {
    file: "app/numerologie/calea-vietii/page.tsx",
    url: "https://www.spirithub.ro/numerologie/calea-vietii",
  },
  {
    file: "app/numerologie/an-personal/page.tsx",
    url: "https://www.spirithub.ro/numerologie/an-personal",
  },
  {
    file: "app/numerologie/nume-destin/page.tsx",
    url: "https://www.spirithub.ro/numerologie/nume-destin",
  },
  {
    file: "app/numerologie/compatibilitate/page.tsx",
    url: "https://www.spirithub.ro/numerologie/compatibilitate",
  },
] as const;

const ARTICLE_JSON_LD_TEMPLATES = [
  "app/ghiduri/[slug]/page.tsx",
  "app/numerologie/calea-vietii/[numar]/page.tsx",
  "app/numerologie/an-personal/[numar]/page.tsx",
] as const;

const SOCIAL_METADATA_PAGES = [
  "app/ghiduri/page.tsx",
  "app/despre/page.tsx",
  "app/confidentialitate/page.tsx",
  "app/termeni/page.tsx",
] as const;

describe("stage 0B structured data and social metadata", () => {
  test("generateWebApplicationJsonLd returns the schema.org WebApplication contract", () => {
    const schema = generateWebApplicationJsonLd({
      name: "Calculator Test",
      description: "Descriere test",
      url: "https://www.spirithub.ro/test",
    });

    expect(schema).toEqual({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Calculator Test",
      description: "Descriere test",
      url: "https://www.spirithub.ro/test",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      inLanguage: "ro",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "RON",
      },
      provider: {
        "@type": "Organization",
        name: "SpiritHub.ro",
        url: "https://www.spirithub.ro",
      },
    });
  });

  test("all 7 calculator pages mount WebApplication JSON-LD with their canonical URL", () => {
    for (const page of CALCULATOR_PAGES) {
      const source = readRepoFile(page.file);
      expect(source, `${page.file} imports and calls generateWebApplicationJsonLd`).toContain(
        "generateWebApplicationJsonLd("
      );
      expect(source, `${page.file} mounts JsonLd`).toContain("<JsonLd");
      expect(source, `${page.file} includes canonical url`).toContain(page.url);
    }
  });

  test("all 3 Article JSON-LD templates include og-image.jpg", () => {
    for (const template of ARTICLE_JSON_LD_TEMPLATES) {
      const source = readRepoFile(template);
      expect(source, `${template} sets Article image`).toMatch(
        /image:\s*"https:\/\/www\.spirithub\.ro\/og-image\.jpg"/
      );
    }
  });

  test("ghiduri, despre, confidentialitate, and termeni define openGraph and twitter metadata", () => {
    for (const page of SOCIAL_METADATA_PAGES) {
      const source = readRepoFile(page);
      expect(source, `${page} defines openGraph`).toContain("openGraph:");
      expect(source, `${page} defines twitter`).toContain("twitter:");
      expect(source, `${page} references /og-image.jpg`).toContain("/og-image.jpg");
    }
  });
});

describe("stage 0B guide taxonomy and reciprocal links", () => {
  test("energia-zilei-cum-sa-o-folosesti uses category Bioritm and links reciprocally with an-personal", () => {
    const energiaGuide = getGuideBySlug("energia-zilei-cum-sa-o-folosesti");
    const personalYearGuide = getGuideBySlug("ce-este-anul-personal-in-numerologie");
    const lifePathGuide = getGuideBySlug("ce-este-calea-vietii-in-numerologie");

    expect(energiaGuide?.category).toBe("Bioritm");

    const energiaRelated = energiaGuide?.relatedLinks?.map((link) => link.href) ?? [];
    const personalYearRelated = personalYearGuide?.relatedLinks?.map((link) => link.href) ?? [];
    const lifePathRelated = lifePathGuide?.relatedLinks?.map((link) => link.href) ?? [];

    expect(energiaRelated).toContain("/ghiduri/ce-este-anul-personal-in-numerologie");
    expect(lifePathRelated).toContain("/ghiduri/ce-este-anul-personal-in-numerologie");
    expect(personalYearRelated).toContain("/ghiduri/energia-zilei-cum-sa-o-folosesti");
  });
});

describe("stage 0B OG date-window guard and share wiring", () => {
  test("isWithinCalendarDayWindow accepts -7, 0, +7 and rejects -8, +8", () => {
    const reference = "2026-07-15";

    expect(isWithinCalendarDayWindow(addCalendarDays(reference, -7), reference, 7)).toBe(true);
    expect(isWithinCalendarDayWindow(reference, reference, 7)).toBe(true);
    expect(isWithinCalendarDayWindow(addCalendarDays(reference, 7), reference, 7)).toBe(true);

    expect(isWithinCalendarDayWindow(addCalendarDays(reference, -8), reference, 7)).toBe(false);
    expect(isWithinCalendarDayWindow(addCalendarDays(reference, 8), reference, 7)).toBe(false);
  });

  test("energia-zilei OG route rejects out-of-window dates with 400 and Cache-Control: no-store", async () => {
    for (const outOfWindowDate of ["2020-01-01", "2099-01-01"]) {
      const response = await getEnergiaZileiOg(
        new Request(`https://www.spirithub.ro/api/og/energia-zilei/${outOfWindowDate}?format=story`),
        { params: Promise.resolve({ date: outOfWindowDate }) }
      );

      expect(response.status, `${outOfWindowDate} status`).toBe(400);
      expect(response.headers.get("Cache-Control"), `${outOfWindowDate} Cache-Control`).toBe(
        "no-store"
      );
    }
  });

  test("EnergiaZileiCard mounts ShareButton for energia-zilei without eager prefetch", () => {
    const source = readRepoFile("components/bioritm/energia-zilei-card.tsx");

    expect(source).toContain("<ShareButton");
    expect(source).toContain('contentType="energia-zilei"');
    expect(source).not.toContain("usePrefetchShareImage");
  });
});

describe("stage 0B cost protection and static rendering", () => {
  test("root layout removes speculationrules script", () => {
    const layoutSource = readRepoFile("app/layout.tsx");
    expect(layoutSource).not.toContain("speculationrules");
  });

  test("/mesaj-zilnic exports force-static without force-dynamic or server getDailyContent", () => {
    const pageSource = readRepoFile("app/mesaj-zilnic/page.tsx");

    expect(pageSource).toContain('export const dynamic = "force-static";');
    expect(pageSource).not.toContain("force-dynamic");
    expect(pageSource).not.toContain("getDailyContent(");
    expect(pageSource).toContain("<MesajZilnicClient />");
    expect(pageSource).toContain("Mesajul Universului");
  });
});
