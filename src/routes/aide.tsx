import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { HelpPage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/aide")({
  validateSearch: validateLocaleSearch,
  head: ({ match }) => getRouteHead("help", match.search.lang),
  component: HelpRoute,
});

function HelpRoute() {
  const { lang } = Route.useSearch();
  return <SiteShell active="help" lang={lang} path={pagePaths.help}><HelpPage lang={lang} /></SiteShell>;
}
