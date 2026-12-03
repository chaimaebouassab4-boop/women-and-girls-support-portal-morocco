import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { pagePaths } from "@/lib/site-content";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches every requested content page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const path of Object.values(pagePaths)) {
      const matches = router.matchRoutes(`${path}?lang=ar`);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });
});
