import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { HomePage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  validateSearch: validateLocaleSearch,
  head: ({ match }) => getRouteHead("home", match.search.lang),
  component: Index,
});

function Index() {
  const { lang } = Route.useSearch();

  return (
    <SiteShell active="home" lang={lang} path={pagePaths.home}>
      <HomePage lang={lang} />
    </SiteShell>
  );
}
