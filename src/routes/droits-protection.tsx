import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { RightsPage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/droits-protection")({
  validateSearch: validateLocaleSearch,
  head: ({ match }) => getRouteHead("rights", match.search.lang),
  component: RightsRoute,
});

function RightsRoute() {
  const { lang } = Route.useSearch();
  return <SiteShell active="rights" lang={lang} path={pagePaths.rights}><RightsPage lang={lang} /></SiteShell>;
}
