import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { ViolencePage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/violences")({
  validateSearch: validateLocaleSearch,
  head: ({ match }) => getRouteHead("violence", match.search.lang),
  component: ViolenceRoute,
});

function ViolenceRoute() {
  const { lang } = Route.useSearch();
  return <SiteShell active="violence" lang={lang} path={pagePaths.violence}><ViolencePage lang={lang} /></SiteShell>;
}
