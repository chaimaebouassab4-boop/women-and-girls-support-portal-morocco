import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { HackathonPage } from "@/components/SitePages";
import { getRouteHead, pagePaths, validateLocaleSearch } from "@/lib/site-content";

export const Route = createFileRoute("/hackathon")({
  validateSearch: validateLocaleSearch,
  head: ({ search }) => getRouteHead("hackathon", search.lang),
  component: HackathonRoute,
});

function HackathonRoute() {
  const { lang } = Route.useSearch();
  return <SiteShell active="hackathon" lang={lang} path={pagePaths.hackathon}><HackathonPage lang={lang} /></SiteShell>;
}