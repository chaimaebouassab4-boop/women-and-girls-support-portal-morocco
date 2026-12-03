import { describe, expect, it } from "vitest";
import {
  accompanimentSteps,
  helpCategories,
  preventionLevels,
  validateLocaleSearch,
  violenceForms,
} from "@/lib/site-content";

describe("public safety content", () => {
  it("covers the six violence forms requested", () => {
    expect(violenceForms).toHaveLength(6);
  });

  it("presents the three requested prevention levels", () => {
    expect(preventionLevels).toHaveLength(3);
  });

  it("presents the four requested accompaniment stages", () => {
    expect(accompanimentSteps).toHaveLength(4);
  });

  it("groups resources by the four requested needs and provides official sources", () => {
    expect(helpCategories.map((group) => group.key)).toEqual([
      "danger",
      "talk",
      "care",
      "orientation",
    ]);
    for (const group of helpCategories) {
      for (const resource of group.resources) {
        expect(resource.source.url.startsWith("https://")).toBe(true);
      }
    }
  });

  it("opens in Arabic unless French is explicitly selected", () => {
    expect(validateLocaleSearch({})?.lang).toBe("ar");
    expect(validateLocaleSearch({ lang: "fr" }).lang).toBe("fr");
    expect(validateLocaleSearch({ lang: "unknown" }).lang).toBe("ar");
  });
});