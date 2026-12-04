import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { AssociationPage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/association")({
  validateSearch: validateLocaleSearch,
  head: ({ match }) => getRouteHead("about", match.search.lang),
  component: AssociationRoute,
});

function AssociationRoute() {
  const { lang } = Route.useSearch();
  return <SiteShell active="about" lang={lang} path={pagePaths.about}><AssociationPage lang={lang} /></SiteShell>;
}
