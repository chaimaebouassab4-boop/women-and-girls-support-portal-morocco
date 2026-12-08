import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { HeartHandshake, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  helpCategories,
  interfaceText,
  pagePaths,
  type Locale,
  type PageKey,
  type PagePath,
} from "@/lib/site-content";
import compactLogo from "@/assets/logo association.jpeg";
import { AmanAssistant } from "@/components/AmanAssistant";

type SiteShellProps = {
  active: PageKey;
  lang: Locale;
  path: PagePath;
  children: ReactNode;
};

const navigationItems: PageKey[] = [
  "home",
  "violence",
  "rights",
  "prevention",
  "help",
  "hackathon",
  "about",
];

function valueOf(text: { ar: string; fr: string }, lang: Locale) {
  return text[lang];
}

type EmergencyResource = {
  title: { ar: string; fr: string };
  phone: string;
};

function isPhoneResource(resource: unknown): resource is EmergencyResource {
  return (
    typeof resource === "object" &&
    resource !== null &&
    "phone" in resource &&
    typeof (resource as { phone: unknown }).phone === "string" &&
    "title" in resource
  );
}

const emergencyPhones: EmergencyResource[] = [];
for (const group of helpCategories) {
  for (const resource of group.resources) {
    if (isPhoneResource(resource)) emergencyPhones.push(resource);
  }
}

export function SiteShell({ active, lang, path, children }: SiteShellProps) {
  const text = interfaceText[lang];
  const direction = lang === "ar" ? "rtl" : "ltr";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = direction;
  }, [direction, lang]);

  return (
    <div className="site-frame" lang={lang} dir={direction}>
      <a className="skip-link" href="#site-main">
        {text.skip}
      </a>
      <header className="site-header">
        <div className="site-header__inner">
          <div className="site-header__top">
            <Link to={pagePaths.home} search={{ lang }} className="brand-link">
              <img className="brand-mark" src={compactLogo} alt="AJASS" />
              <span className="brand-name">
                <strong>AJASS</strong>
                <span>{text.associationName}</span>
              </span>
            </Link>
            <div className="site-header__tools">
              <nav className="language-switch" aria-label={text.language}>
                <Link
                  to={path}
                  search={{ lang: "ar" }}
                  className="language-switch__choice"
                  aria-current={lang === "ar" ? "true" : undefined}
                  lang="ar"
                  dir="rtl"
                  onClick={() => setMenuOpen(false)}
                >
                  العربية
                </Link>
                <Link
                  to={path}
                  search={{ lang: "fr" }}
                  className="language-switch__choice"
                  aria-current={lang === "fr" ? "true" : undefined}
                  lang="fr"
                  dir="ltr"
                  onClick={() => setMenuOpen(false)}
                >
                  Français
                </Link>
              </nav>
              <Button asChild size="lg" className="site-header__help">
                <Link to={pagePaths.help} search={{ lang }}>
                  <HeartHandshake aria-hidden="true" />
                  {text.help}
                </Link>
              </Button>
              <button
                type="button"
                className="menu-toggle"
                aria-expanded={menuOpen}
                aria-controls="site-navigation"
                aria-label={menuOpen ? text.closeMenu : text.openMenu}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              </button>
            </div>
          </div>
          <nav
            className="site-nav"
            id="site-navigation"
            aria-label={text.navLabel}
            data-open={menuOpen}
          >
            <div className="nav-list">
              {navigationItems.map((item) => (
                <Link
                  key={item}
                  to={pagePaths[item]}
                  search={{ lang }}
                  className="nav-link"
                  aria-current={active === item ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {text.navigation[item]}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <main id="site-main">{children}</main>
      <AmanAssistant key={lang} lang={lang} />

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__identity">
            <strong>AJASS</strong>
            <span>{text.associationName}</span>
            <p>{text.mission}</p>
          </div>
          <nav className="site-footer__links" aria-label={text.footerLabel}>
            {navigationItems.map((item) => (
              <Link
                key={item}
                to={pagePaths[item]}
                search={{ lang }}
                aria-current={active === item ? "page" : undefined}
              >
                {text.navigation[item]}
              </Link>
            ))}
          </nav>
          <div className="site-footer__emergency">
            <p className="site-footer__emergency-title">
              {lang === "ar" ? "أرقام الطوارئ" : "Numéros d’urgence"}
            </p>
            <ul className="site-footer__emergency-list">
              {emergencyPhones.map((resource) => (
                <li key={resource.phone}>
                  <a href={`tel:${resource.phone}`}>
                    {valueOf(resource.title, lang)} ·{" "}
                    <strong>{resource.phone}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="site-header__help">
              <Link to={pagePaths.help} search={{ lang }}>
                <HeartHandshake aria-hidden="true" />
                {text.help}
              </Link>
            </Button>
          </div>
        </div>
      </footer>

    </div>
  );
}
