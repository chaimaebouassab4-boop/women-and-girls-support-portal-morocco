import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { PreventionPage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/prevention-accompagnement")({
  validateSearch: validateLocaleSearch,
  head: ({ match }) => getRouteHead("prevention", match.search.lang),
  component: PreventionRoute,
});

function PreventionRoute() {
  const { lang } = Route.useSearch();
  return <SiteShell active="prevention" lang={lang} path={pagePaths.prevention}><PreventionPage lang={lang} /></SiteShell>;
}
