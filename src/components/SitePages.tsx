import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Brain,
  CircleHelp,
  ExternalLink,
  Hand,
  HandCoins,
  HeartHandshake,
  HeartPulse,
  Landmark,
  MessageCircleHeart,
  MonitorSmartphone,
  Phone,
  ShieldAlert,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  accompanimentSteps,
  associationConfig,
  effectsAndBarriers,
  emergencySource,
  hackathonContent,
  helpCategories,
  homeContent,
  interfaceText,
  legalSources,
  pagePaths,
  preventionLevels,
  serviceSources,
  supportRoles,
  violenceForms,
  type Locale,
  type PageKey,
} from "@/lib/site-content";
import { reportingLinks, researchContent } from "@/lib/research-content";
import { supportDirectory } from "@/lib/support-directory";
import heroIllustration from "@/assets/hero-protection.png";
import violenceIllustration from "@/assets/violence-awareness.svg";
import violencePhysicalIllustration from "@/assets/illustrations/violence-physical.svg";
import violencePsychologicalIllustration from "@/assets/illustrations/violence-psychological.svg";
import violenceSexualIllustration from "@/assets/illustrations/violence-sexual.svg";
import violenceEconomicIllustration from "@/assets/illustrations/violence-economic.svg";
import violenceDigitalIllustration from "@/assets/illustrations/violence-digital.svg";
import violenceSocialIllustration from "@/assets/illustrations/violence-social.svg";
import rightsIllustration from "@/assets/illustrations/rights.svg";
import preventionIllustration from "@/assets/illustrations/prevention.svg";
import helpIllustration from "@/assets/illustrations/help.svg";
import fullAssociationLogo from "@/assets/association.jpeg";
import { Link } from "@tanstack/react-router";

type Localized = { ar: string; fr: string };

function value(locale: Locale, text: Localized) {
  return text[locale];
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

function PageHeading({
  lang,
  eyebrow,
  title,
  description,
}: {
  lang: Locale;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
        {description}
      </p>
    </header>
  );
}

function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <header className="section-heading">
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}

type IllustratedCardItem = { title: Localized; detail: Localized };

function IllustratedCards({
  items,
  lang,
  className = "illustration-grid",
}: {
  items: readonly IllustratedCardItem[];
  lang: Locale;
  className?: string;
}) {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <article className="illustration-card" key={value("fr", item.title)}>
          <span className="illustration-card__index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{value(lang, item.title)}</h3>
          <p>{value(lang, item.detail)}</p>
        </article>
      ))}
    </div>
  );
}

function LocalizedIllustrations({
  items,
  lang,
  className = "illustration-list",
}: {
  items: readonly Localized[];
  lang: Locale;
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item, index) => (
        <li key={`${index}-${value("fr", item)}`}>
          <span className="illustration-list__mark" aria-hidden="true">{index + 1}</span>
          <span>{value(lang, item)}</span>
        </li>
      ))}
    </ul>
  );
}

function OfficialSource({ lang, title, url }: { lang: Locale; title: string; url: string }) {
  return (
    <a className="source-link" href={url} target="_blank" rel="noreferrer">
      {title}
      <ExternalLink size={15} aria-hidden="true" />
      <span className="sr-only">({lang === "ar" ? "يفتح في نافذة جديدة" : "ouvre dans un nouvel onglet"})</span>
    </a>
  );
}

function PageLink({
  lang,
  page,
  children,
  variant = "default",
  size = "default",
}: {
  lang: Locale;
  page: PageKey;
  children: React.ReactNode;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Button asChild variant={variant} size={size}>
      <Link to={pagePaths[page]} search={{ lang }}>
        {children}
      </Link>
    </Button>
  );
}

const formIllustrations = {
  physical: violencePhysicalIllustration,
  psychological: violencePsychologicalIllustration,
  sexual: violenceSexualIllustration,
  economic: violenceEconomicIllustration,
  digital: violenceDigitalIllustration,
  social: violenceSocialIllustration,
} as const;

function EmergencyStrip({ lang }: { lang: Locale }) {
  const emergencyPhones: EmergencyResource[] = [];
  for (const group of helpCategories) {
    for (const resource of group.resources) {
      if (isPhoneResource(resource)) emergencyPhones.push(resource);
    }
  }
  return (
    <section
      className="emergency-strip"
      aria-label={lang === "ar" ? "أرقام الطوارئ" : "Numéros d’urgence"}
    >
      <div className="emergency-strip__inner">
        <p className="emergency-strip__label">
          {lang === "ar" ? "أرقام الطوارئ" : "Numéros d’urgence"}
        </p>
        <ul className="emergency-strip__list">
          {emergencyPhones.map((resource) => (
            <li className="emergency-strip__item" key={resource.phone}>
              <a href={`tel:${resource.phone}`}>
                <Phone aria-hidden="true" size={17} />
                <span className="emergency-strip__name">{value(lang, resource.title)}</span>
                <span className="emergency-strip__number">{resource.phone}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomePage({ lang }: { lang: Locale }) {
  const text = interfaceText[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <>
      <div className="page-container page-container--home">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="home-hero__copy">
            <div className="home-hero__content">
              <p className="eyebrow">{text.shortBrand}</p>
              <h1 id="home-title">{value(lang, homeContent.title)}</h1>
              <p className="home-hero__lead">{value(lang, homeContent.intro)}</p>
              <div className="button-row">
                <PageLink lang={lang} page="help" size="lg">
                  <HeartHandshake aria-hidden="true" />
                  {text.help}
                </PageLink>
                <PageLink lang={lang} page="violence" variant="outline" size="lg">
                  <BookOpenCheck aria-hidden="true" />
                  {lang === "ar" ? "فهم العنف" : "Comprendre les violences"}
                </PageLink>
              </div>
            </div>
          </div>
          <figure className="home-hero__scene">
            <img
              className="home-hero__image"
              src={heroIllustration}
              alt={value(lang, {
                ar: "رسم لامرأة تحمي فتاة وترفع يدها لصد قبضة مهددة.",
                fr: "Illustration d’une femme protégeant une fille face à un poing menaçant.",
              })}
              fetchPriority="high"
            />
          </figure>
        </section>
      </div>

      <EmergencyStrip lang={lang} />

      <section className="home-channels">
        <div className="page-container">
          <SectionHeading
            title={value(lang, homeContent.exploreTitle)}
            description={value(lang, homeContent.exploreIntro)}
          />
          <div className="home-route-grid">
            {homeContent.explorationCards.map((card) => (
              <Link
                key={card.page}
                className={`route-card route-card--${card.page}`}
                to={pagePaths[card.page]}
                search={{ lang }}
              >
                <span>
                  <h3>{value(lang, card.title)}</h3>
                  <p>{value(lang, card.detail)}</p>
                </span>
                <span className="route-card__arrow" aria-hidden="true">
                  <Arrow size={20} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--white home-violence-preview">
        <div className="page-container">
          <div className="home-violence-preview__inner">
            <figure className="page-illustration">
              <img
                src={violenceIllustration}
                alt={value(lang, {
                  ar: "رسم توعوي لامرأة تحمي طفلة من يد مهددة، في دعوة إلى الوقاية من العنف.",
                  fr: "Illustration de sensibilisation : une femme protège une enfant d’une main menaçante, pour évoquer la prévention des violences.",
                })}
              />
              <figcaption>
                {value(lang, {
                  ar: "صورة رمزية للتوعية بالوقاية وحماية النساء والفتيات.",
                  fr: "Une image symbolique pour sensibiliser à la prévention et à la protection des femmes et des filles.",
                })}
              </figcaption>
            </figure>
            <div>
              <SectionHeading
                title={value(lang, {
                  ar: "فهم العنف",
                  fr: "Comprendre les violences",
                })}
                description={value(lang, {
                  ar: "قد يتخذ العنف أشكالًا مختلفة، وقد يحدث في أكثر من سياق.",
                  fr: "Les violences peuvent prendre différentes formes et survenir dans plusieurs contextes.",
                })}
              />
              <ul className="home-violence-preview__list">
                {violenceForms.map((form) => (
                  <li key={form.key}>
                    <Link to={pagePaths.violence} search={{ lang }} hash="forms">
                      {value(lang, form.title)}
                      <Arrow aria-hidden="true" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-section--mist home-rights-band">
        <div className="page-container">
          <div className="home-rights-band__inner">
            <div>
              <SectionHeading
                title={value(lang, {
                  ar: "الحقوق والحماية",
                  fr: "Droits et protection",
                })}
                description={value(lang, {
                  ar: "القانون رقم 103-13، الذي دخل حيز التنفيذ في شتنبر 2018، ودستور 2011.",
                  fr: "La loi n° 103.13, entrée en vigueur en septembre 2018, et la Constitution de 2011.",
                })}
              />
              <div className="button-row">
                <PageLink lang={lang} page="rights" variant="outline" size="lg">
                  {value(lang, {
                    ar: "الحقوق والحماية",
                    fr: "Droits et protection",
                  })}
                  <Arrow aria-hidden="true" size={18} />
                </PageLink>
              </div>
            </div>
            <figure className="page-illustration">
              <img
                src={rightsIllustration}
                alt={value(lang, {
                  ar: "رسم رمزي لميزان العدالة ووثيقة مختومة: القانون يحمي.",
                  fr: "Illustration symbolique : une balance et un document scellé — la loi protège.",
                })}
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="home-section home-prevention-band">
        <div className="page-container">
          <div className="home-prevention-band__inner">
            <figure className="page-illustration">
              <img
                src={preventionIllustration}
                alt={value(lang, {
                  ar: "رسم رمزي لثلاث درجات صاعدة تؤدي إلى نبتة: الوقاية نمو خطوة بخطوة.",
                  fr: "Illustration symbolique : trois marches qui montent vers une jeune pousse — la prévention grandit pas à pas.",
                })}
              />
            </figure>
            <div>
              <SectionHeading
                title={value(lang, {
                  ar: "الوقاية والمواكبة",
                  fr: "Prévention et accompagnement",
                })}
                description={value(lang, {
                  ar: "ثلاثة مستويات للوقاية، وأربع خطوات للمواكبة: الاستقبال والإنصات، التقييم، التوجيه، المتابعة.",
                  fr: "Trois niveaux de prévention et quatre étapes d’accompagnement : accueil et écoute, évaluation, orientation, suivi.",
                })}
              />
              <div className="button-row">
                <PageLink lang={lang} page="prevention" variant="outline" size="lg">
                  {value(lang, {
                    ar: "الوقاية والمواكبة",
                    fr: "Prévention et accompagnement",
                  })}
                  <Arrow aria-hidden="true" size={18} />
                </PageLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-section--muted home-trust-band">
        <div className="page-container">
          <SectionHeading
            title={value(lang, {
              ar: "لماذا يمكنك الوثوق بهذا الموقع؟",
              fr: "Pourquoi faire confiance à ce site ?",
            })}
            description={value(lang, associationConfig.method)}
          />
          <p>{text.mission}</p>
          <div className="button-row">
            <PageLink lang={lang} page="about" variant="outline" size="lg">
              {value(lang, { ar: "من نحن", fr: "L’association" })}
              <Arrow aria-hidden="true" size={18} />
            </PageLink>
          </div>
        </div>
      </section>
    </>
  );
}

const formIcons = {
  physical: Hand,
  psychological: Brain,
  sexual: HeartPulse,
  economic: HandCoins,
  digital: MonitorSmartphone,
  social: UsersRound,
} as const;

export function ViolencePage({ lang }: { lang: Locale }) {
  const text = interfaceText[lang];
  const consequenceGroups = [
    researchContent.consequences.psychological,
    researchContent.consequences.social,
    researchContent.consequences.economic,
    researchContent.consequences.health,
  ];

  return (
    <div className="page-container">
      <div className="violence-page-intro">
        <PageHeading
          lang={lang}
          eyebrow={value(lang, { ar: "معلومات تحترم التجارب", fr: "Des repères sans jugement" })}
          title={value(lang, { ar: "فهم العنف", fr: "Comprendre les violences" })}
          description={value(lang, {
            ar: "قد يتخذ العنف أشكالًا مختلفة، وقد يحدث في أكثر من سياق. لا تحتاج التجربة إلى أن تبدو بطريقة معينة حتى تستحقي الدعم.",
            fr: "Les violences peuvent prendre différentes formes et survenir dans plusieurs contextes. Aucune expérience n’a besoin de correspondre à un modèle pour mériter d’être entendue.",
          })}
        />
        <figure className="violence-illustration">
          <img
            src={violenceIllustration}
            alt={value(lang, {
              ar: "رسم توعوي لامرأة تحمي طفلة من يد مهددة، في دعوة إلى الوقاية من العنف.",
              fr: "Illustration de sensibilisation : une femme protège une enfant d’une main menaçante, pour évoquer la prévention des violences.",
            })}
          />
          <figcaption>
            {value(lang, {
              ar: "صورة رمزية للتوعية بالوقاية وحماية النساء والفتيات.",
              fr: "Une image symbolique pour sensibiliser à la prévention et à la protection des femmes et des filles.",
            })}
          </figcaption>
        </figure>
      </div>

      <nav
        className="anchor-list"
        aria-label={value(lang, { ar: "في هذه الصفحة", fr: "Sur cette page" })}
      >
        <a href="#forms">{value(lang, { ar: "الأشكال", fr: "Les formes" })}</a>
        <a href="#contexts">{value(lang, { ar: "السياقات", fr: "Les contextes" })}</a>
        <a href="#consequences">{value(lang, { ar: "الآثار", fr: "Les conséquences" })}</a>
        <a href="#barriers">{value(lang, { ar: "العوائق", fr: "Les obstacles" })}</a>
      </nav>

      <section className="content-section report-overview">
        <SectionHeading
          title={value(lang, researchContent.overview.title)}
          description={value(lang, researchContent.overview.context)}
        />
        <p className="report-overview__importance">{value(lang, researchContent.overview.importance)}</p>
        <aside className="report-question">
          <span className="section-kicker">{value(lang, { ar: "الإشكالية", fr: "Question de départ" })}</span>
          <p>{value(lang, researchContent.overview.question)}</p>
        </aside>
        <div className="report-subsection">
          <h3>{value(lang, { ar: "أهداف هذا العمل", fr: "Objectifs du travail" })}</h3>
          <LocalizedIllustrations items={researchContent.overview.objectives} lang={lang} className="objective-list" />
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "سمات مشتركة", fr: "Des caractéristiques à garder en tête" })}
          description={value(lang, {
            ar: "تختلف التجارب، وهذه السمات تساعد على فهم الظاهرة دون اختزال تجربة أي شخص.",
            fr: "Les expériences sont différentes. Ces repères aident à comprendre le phénomène sans réduire le vécu de chaque personne.",
          })}
        />
        <LocalizedIllustrations items={researchContent.characteristics} lang={lang} />
      </section>

      <section className="content-section" id="forms" aria-labelledby="forms-title">
        <SectionHeading
          title={value(lang, {
            ar: "ستة أشكال شائعة",
            fr: "Six formes à reconnaître",
          })}
          description={value(lang, {
            ar: "هذه أمثلة للتوعية وليست قائمة شاملة أو بديلًا عن الاستشارة المتخصصة.",
            fr: "Ces exemples servent à sensibiliser ; ils ne constituent ni une liste exhaustive ni un avis spécialisé.",
          })}
        />
        <div className="violence-grid" id="forms-title">
          {violenceForms.map((item, index) => {
            const Icon = formIcons[item.key];
            return (
              <article className="violence-card" key={item.key}>
                <figure className="violence-card__figure">
                  <img src={formIllustrations[item.key]} alt={value(lang, item.definition)} />
                </figure>
                <div className="violence-card__top">
                  <span className="violence-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="topic-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3>{value(lang, item.title)}</h3>
                </div>
                <p>{value(lang, item.definition)}</p>
                <p className="violence-card__example">{value(lang, item.example)}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "عوامل قد تساهم في استمرار العنف", fr: "Des facteurs qui peuvent favoriser les violences" })}
          description={value(lang, {
            ar: "قد تتداخل هذه العوامل وتزيد من صعوبة الخروج من وضعية العنف.",
            fr: "Ces facteurs peuvent se combiner et renforcer certaines situations de vulnérabilité.",
          })}
        />
        <IllustratedCards items={researchContent.factors} lang={lang} />
      </section>

      <section className="content-section context-band">
        <SectionHeading
          title={value(lang, { ar: "العنف مسألة حقوق إنسان", fr: "Les violences : une question de droits humains" })}
          description={value(lang, {
            ar: "تتطلب الوقاية والحماية مسؤولية مشتركة بين السلطات والمؤسسات والجمعيات والمجتمع المدني.",
            fr: "La prévention et la protection impliquent les pouvoirs publics, les institutions, les associations et la société civile.",
          })}
        />
        <LocalizedIllustrations items={researchContent.humanRights} lang={lang} className="rights-points" />
      </section>

      <section
        className="content-section context-band"
        id="contexts"
        aria-labelledby="contexts-title"
      >
        <SectionHeading
          title={value(lang, {
            ar: "أين يمكن أن يحدث العنف؟",
            fr: "Où les violences peuvent-elles survenir ?",
          })}
          description={value(lang, {
            ar: "قد يحدث داخل الأسرة أو خارجها، حضوريًا أو عبر الوسائط الرقمية.",
            fr: "Elles peuvent avoir lieu dans la famille ou en dehors, en présence ou par l’intermédiaire du numérique.",
          })}
        />
        <IllustratedCards
          items={researchContent.contexts}
          lang={lang}
          className="illustration-grid illustration-grid--two"
        />
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "فئات قد تواجه عوائق إضافية", fr: "Des femmes pouvant rencontrer des obstacles supplémentaires" })}
          description={value(lang, {
            ar: "قد تزيد بعض الظروف من التعرض للعنف أو تصعّب الوصول إلى الموارد. ويمكن أن تتعرض أي امرأة للعنف، مهما كان عمرها أو وضعها أو أصلها.",
            fr: "Certaines situations peuvent accroître l’exposition ou compliquer l’accès aux ressources. Toute femme peut cependant subir des violences, quels que soient son âge, sa situation ou son origine.",
          })}
        />
        <LocalizedIllustrations items={researchContent.vulnerableGroups} lang={lang} />
      </section>

      <section className="content-section" id="consequences">
        <SectionHeading
          title={value(lang, {
            ar: "آثار محتملة للعنف",
            fr: "Des conséquences possibles",
          })}
          description={value(lang, {
            ar: "قد تتداخل الآثار النفسية والاجتماعية والاقتصادية والصحية، وتختلف من تجربة إلى أخرى.",
            fr: "Les répercussions psychologiques, sociales, économiques et sanitaires peuvent se cumuler et varient d’une expérience à l’autre.",
          })}
        />
        <div className="consequence-grid">
          {consequenceGroups.map((group) => (
            <article className="consequence-card" key={value("fr", group.title)}>
              <h3>{value(lang, group.title)}</h3>
              <LocalizedIllustrations items={group.items} lang={lang} className="compact-illustration-list" />
            </article>
          ))}
        </div>
        <p className="report-note">{value(lang, researchContent.consequences.familyNote)} {value(lang, effectsAndBarriers.note)}</p>
      </section>

      <section className="content-section" id="barriers">
        <SectionHeading
          title={value(lang, effectsAndBarriers.barriersTitle)}
          description={value(lang, {
            ar: "هذه العوائق لا تقلل من جدية التجربة ولا تنقل مسؤولية العنف إلى من تعرضت له.",
            fr: "Ces obstacles ne diminuent pas la gravité des faits et ne déplacent jamais la responsabilité vers la personne qui les subit.",
          })}
        />
        <LocalizedIllustrations items={researchContent.reportingBarriers} lang={lang} />
      </section>

      <section className="content-section">
        <PageLink lang={lang} page="help" size="lg">
          <HeartHandshake aria-hidden="true" />
          {text.help}
        </PageLink>
      </section>
    </div>
  );
}

export function RightsPage({ lang }: { lang: Locale }) {
  return (
    <div className="page-container">
      <PageHeading
        lang={lang}
        eyebrow={value(lang, { ar: "مراجع قانونية رسمية", fr: "Repères juridiques officiels" })}
        title={value(lang, { ar: "الحقوق والحماية", fr: "Droits et protection" })}
        description={value(lang, {
          ar: "ملخص تعريفي للمؤسسات والنصوص؛ لا يحل محل المشورة القانونية ولا يقيّم حالة فردية.",
          fr: "Un aperçu des textes et des institutions ; il ne remplace pas un conseil juridique et n’évalue pas une situation individuelle.",
        })}
      />

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "ثلاث ركائز للعمل المؤسساتي", fr: "Trois principes du cadre juridique et institutionnel" })}
          description={value(lang, {
            ar: "تجمع الأطر القانونية والمؤسساتية بين الوقاية والحماية والمساءلة لضمان احترام الحقوق.",
            fr: "Les lois, institutions et mécanismes visent à prévenir les violences, protéger les personnes concernées et engager la responsabilité des auteurs conformément au droit.",
          })}
        />
        <IllustratedCards items={researchContent.legalPrinciples} lang={lang} />
      </section>

      <figure className="page-illustration">
        <img
          src={rightsIllustration}
          alt={value(lang, {
            ar: "رسم رمزي لميزان العدالة ووثيقة مختومة: القانون يحمي.",
            fr: "Illustration symbolique : une balance et un document scellé — la loi protège.",
          })}
        />
      </figure>

      <section className="content-section legal-grid">
        {(["constitution", "law"] as const).map((key) => {
          const item = legalSources[key];
          return (
            <article className="legal-reference" key={key}>
              <h2>{value(lang, item.title)}</h2>
              <p>{value(lang, item.description)}</p>
              <OfficialSource lang={lang} title={interfaceText[lang].source} url={item.url} />
            </article>
          );
        })}
      </section>

      <section className="content-section context-band">
        <SectionHeading
          title={value(lang, { ar: "اتفاقيات ومرجعيات دولية", fr: "Conventions et repères internationaux" })}
          description={value(lang, {
            ar: "يندرج هذا الموضوع أيضًا ضمن مرجعيات حقوق الإنسان وحقوق المرأة والطفل.",
            fr: "Le travail de référence mentionne également les cadres internationaux relatifs aux droits humains, des femmes et des enfants.",
          })}
        />
        <LocalizedIllustrations items={researchContent.conventions} lang={lang} />
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "جهات تتدخل ضمن اختصاصها", fr: "Des institutions qui interviennent selon leurs compétences" })}
          description={value(lang, {
            ar: "تتطلب الاستجابة تنسيقًا بين مؤسسات متعددة. تختلف المهام والخدمات حسب الجهة والمكان.",
            fr: "La réponse repose sur plusieurs acteurs ; leurs missions et les services disponibles varient selon l’institution et le lieu.",
          })}
        />
        <IllustratedCards items={researchContent.institutions} lang={lang} className="illustration-grid illustration-grid--two" />
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "دور خلايا التكفل", fr: "Le rôle des cellules de prise en charge" })}
          description={value(lang, {
            ar: "تنظم الخلايا التنسيق بين المصالح المختصة لاستقبال النساء وتيسير معرفة المسارات الممكنة. وتختلف الخدمات المتاحة حسب الجهة والمؤسسة.",
            fr: "Les cellules facilitent la coordination entre services compétents, l’accueil et la compréhension des démarches possibles. Les services disponibles varient selon le lieu et la structure.",
          })}
        />
        <OfficialSource lang={lang} title={value(lang, legalSources.law.title)} url={legalSources.law.url} />
        <LocalizedIllustrations items={researchContent.cellsTasks} lang={lang} className="process-flow" />
      </section>

      <section className="content-section" aria-label={value(lang, { ar: "أنواع الخدمات", fr: "Types de services" })}>
        <div className="cell-steps">
          {supportRoles.map((role, index) => (
            <article className="cell-step" key={role.title.fr}>
              <strong aria-label={`${index + 1}`}>{index + 1}</strong>
              <h3>{value(lang, role.title)}</h3>
              <p>{value(lang, role.description)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "أدوار مهنية في الوقاية والحماية", fr: "Le rôle des professionnels du travail social" })}
          description={value(lang, {
            ar: "تساعد معرفة النصوص والخدمات على الإعلام وتقييم الاحتياجات والتوجيه، مع احترام السرية والاختيارات والحقوق.",
            fr: "Connaître les textes et les dispositifs aide à informer, évaluer les besoins et orienter, dans le respect des droits et des choix de la personne.",
          })}
        />
        <IllustratedCards items={researchContent.professionalRoles} lang={lang} />
      </section>

      <section className="content-section">
        <PageLink lang={lang} page="help" size="lg">
          <HeartHandshake aria-hidden="true" />
          {interfaceText[lang].help}
        </PageLink>
      </section>
    </div>
  );
}

export function PreventionPage({ lang }: { lang: Locale }) {
  return (
    <div className="page-container">
      <PageHeading
        lang={lang}
        eyebrow={value(lang, { ar: "الاستجابة في كل مرحلة", fr: "Agir à chaque étape" })}
        title={value(lang, { ar: "الوقاية والمواكبة", fr: "Prévention et accompagnement" })}
        description={value(lang, {
          ar: "تتوزع الوقاية على ما قبل العنف وأثناء ظهور مؤشرات الخطر وبعد حدوثه. أما المواكبة فتحترم اختيارات المرأة وتطور حاجتها.",
          fr: "La prévention agit avant les violences, dès les premiers signes et après leur survenue. L’accompagnement respecte les choix de la personne et l’évolution de ses besoins.",
        })}
      />

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "ثلاثة مسارات متكاملة", fr: "Trois démarches complémentaires" })}
          description={value(lang, {
            ar: "تجمع الاستجابة بين الوقاية من العنف، والتوعية، ومواكبة الأشخاص المتضررين مع احترام الكرامة والحقوق والاستقلالية.",
            fr: "La réponse associe prévention, sensibilisation et accompagnement, dans le respect de la dignité, des droits et de l’autonomie.",
          })}
        />
        <IllustratedCards items={researchContent.preventionPillars} lang={lang} />
      </section>

      <section className="content-section">
        <figure className="page-illustration">
          <img
            src={preventionIllustration}
            alt={value(lang, {
              ar: "رسم رمزي لثلاث درجات صاعدة تؤدي إلى نبتة: الوقاية نمو خطوة بخطوة.",
              fr: "Illustration symbolique : trois marches qui montent vers une jeune pousse — la prévention grandit pas à pas.",
            })}
          />
        </figure>
        <SectionHeading
          title={value(lang, {
            ar: "مستويات الوقاية الثلاثة",
            fr: "Les trois niveaux de prévention",
          })}
          description={value(lang, {
            ar: "يكمل كل مستوى الآخر؛ والأمثلة المقترحة قابلة للتكييف حسب السياق.",
            fr: "Ces niveaux se complètent ; les exemples peuvent être adaptés à chaque contexte.",
          })}
        />
        <div className="prevention-grid">
          {preventionLevels.map((item, index) => (
            <article className="level-card" key={item.title.fr}>
              <span className="level-card__number">{lang === "ar" ? `٠${index + 1}` : `0${index + 1}`}</span>
              <h3>{value(lang, item.title)}</h3>
              <p>{value(lang, item.description)}</p>
              <p className="violence-card__example">{value(lang, item.example)}</p>
            </article>
          ))}
        </div>
        <p className="report-note">{value(lang, researchContent.preventionSettings)}</p>
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "أفكار للتوعية", fr: "Des exemples d’actions de sensibilisation" })}
          description={value(lang, {
            ar: "تساعد التوعية على مواجهة تطبيع العنف وتعزيز ثقافة الاحترام واللاعنف.",
            fr: "La sensibilisation aide à lutter contre la banalisation des violences et à promouvoir le respect et la non-violence.",
          })}
        />
        <LocalizedIllustrations items={researchContent.awarenessActions} lang={lang} />
        <aside className="proposal-band report-proposal">
          <p className="section-kicker">{value(lang, researchContent.inasWorkshop.title)}</p>
          <p>{value(lang, researchContent.inasWorkshop.note)}</p>
          <LocalizedIllustrations items={researchContent.inasWorkshop.parts} lang={lang} className="compact-illustration-list" />
        </aside>
      </section>

      <section className="content-section" aria-labelledby="pathway-title">
        <SectionHeading
          title={value(lang, { ar: "مسار المواكبة الاجتماعية", fr: "Un parcours d’accompagnement social" })}
          description={value(lang, {
            ar: "أربع خطوات مرنة تساعد على الانتقال من الاستماع إلى دعم مناسب.",
            fr: "Quatre étapes souples pour passer de l’écoute à un soutien adapté.",
          })}
        />
        <div className="support-path" id="pathway-title">
          {accompanimentSteps.map((step, index) => (
            <article className="support-path__step" key={step.title.fr}>
              <span className="support-path__number">{index + 1}</span>
              <h3>{value(lang, step.title)}</h3>
              <p>{value(lang, step.description)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "مسؤوليات مهنية في المواكبة", fr: "Repères pour l’accompagnement social" })}
          description={value(lang, {
            ar: "لا تقتصر المواكبة على المساعدة المادية أو الإدارية؛ بل تأخذ الوضع العام والموارد والاختيارات بعين الاعتبار.",
            fr: "L’accompagnement ne se limite pas à une aide matérielle ou administrative : il considère la situation globale, les ressources et les choix de la personne.",
          })}
        />
        <LocalizedIllustrations items={researchContent.socialWorkTasks} lang={lang} />
        <p className="report-note">{value(lang, researchContent.professionalAnalysis)}</p>
      </section>

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "توصيات لتطوير الاستجابة", fr: "Recommandations pour renforcer la réponse" })}
          description={value(lang, {
            ar: "تقترح الوثيقة أربعة مجالات للتحسين: الوقاية والحماية والمواكبة والتنسيق المؤسساتي.",
            fr: "Le travail de référence propose d’agir sur quatre leviers : prévention, protection, accompagnement social et coordination institutionnelle.",
          })}
        />
        <div className="illustration-grid illustration-grid--two">
          {researchContent.recommendations.map((item, index) => (
            <article className="illustration-card recommendation-card" key={value("fr", item.title)}>
              <span className="illustration-card__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{value(lang, item.title)}</h3>
              <LocalizedIllustrations items={item.items} lang={lang} className="compact-illustration-list" />
            </article>
          ))}
        </div>
      </section>

      <section className="content-section context-band">
        <SectionHeading
          title={value(lang, { ar: "آفاق مستقبلية", fr: "Perspectives d’avenir" })}
          description={value(lang, {
            ar: "تتطلب الاستدامة مقاربة تشاركية وشاملة وتقييمًا مستمرًا لما ينجح وما يحتاج إلى تطوير.",
            fr: "Une approche durable et inclusive suppose de coordonner les acteurs et d’évaluer les réponses dans le temps.",
          })}
        />
        <LocalizedIllustrations items={researchContent.futurePerspectives} lang={lang} />
      </section>
    </div>
  );
}

function ResourceCard({ lang, resource }: { lang: Locale; resource: (typeof helpCategories)[number]["resources"][number] }) {
  const title = value(lang, resource.title);
  const source = resource.source;
  return (
    <article className="resource-card">
      <div className="resource-card__top">
        <span className="resource-card__icon" aria-hidden="true">
          {"phone" in resource ? <HeartHandshake size={20} /> : <Landmark size={20} />}
        </span>
        <h3>{title}</h3>
      </div>
      <p>{value(lang, resource.role)}</p>
      <p className="resource-card__area">
        <strong>{value(lang, { ar: "النطاق: ", fr: "Zone : " })}</strong>
        {value(lang, resource.area)}
      </p>
      <p className="resource-card__source">
        <OfficialSource lang={lang} title={value(lang, source.title)} url={source.url} />
      </p>
      <div className="resource-card__actions">
        {"phone" in resource ? (
          <Button asChild size="call">
            <a
              href={`tel:${resource.phone}`}
              aria-label={`${value(lang, { ar: "اتصال بـ", fr: "Appeler le" })} ${title} ${resource.phone}`}
            >
              <Phone aria-hidden="true" size={18} />
              {interfaceText[lang].call}{" "}
              <span className="resource-card__phone">{resource.phone}</span>
            </a>
          </Button>
        ) : (
          <Button asChild size="sm" variant="outline">
            <a href={source.url} target="_blank" rel="noreferrer">
              {interfaceText[lang].directions}
              <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}

export function HelpPage({ lang }: { lang: Locale }) {
  return (
    <div className="page-container">
      <PageHeading
        lang={lang}
        eyebrow={value(lang, { ar: "موارد رسمية موثقة", fr: "Ressources officielles documentées" })}
        title={value(lang, { ar: "طلب المساعدة", fr: "Trouver de l’aide" })}
        description={value(lang, {
          ar: "اختاري المورد الأقرب إلى حاجتك. لا يرسل هذا الموقع بلاغًا ولا يتلقى شهادات أو رسائل طوارئ.",
          fr: "Choisissez la ressource correspondant à votre besoin. Ce site ne transmet aucun signalement et ne reçoit ni témoignage ni message d’urgence.",
        })}
      />

      <figure className="page-illustration help-illustration">
        <img
          src={helpIllustration}
          alt={value(lang, {
            ar: "رسم رمزي لسماعة هاتف وباب مفتوح يخرج منه الضوء: المساعدة في متناول اليد.",
            fr: "Illustration symbolique : un combiné téléphonique et une porte ouverte d’où vient la lumière — l’aide est à portée de main.",
          })}
        />
      </figure>

      <aside className="help-intro">
        <ShieldAlert aria-hidden="true" />
        <p>
          {value(lang, {
            ar: "إذا كان هناك خطر فوري، استعملي رقم الطوارئ المناسب للمكان الذي توجدين فيه، أو توجهي إلى أقرب خدمة مختصة.",
            fr: "En cas de danger immédiat, utilisez le numéro d’urgence correspondant à votre lieu de situation ou adressez-vous au service compétent le plus proche.",
          })}
        </p>
      </aside>

      <section className="content-section support-directory" aria-labelledby="support-directory-title">
        <header className="section-heading">
          <h2 id="support-directory-title">{value(lang, { ar: "دليل الجمعيات ومراكز الإنصات والمواكبة", fr: "Annuaire des associations et centres d’écoute" })}</h2>
          <p>{value(lang, { ar: "ابحثي عن موارد قريبة منك حسب المدينة ونوع الدعم، أو اطلعي على الخدمات المخصصة للأطفال واللاجئين وطالبي اللجوء.", fr: "Cherchez des ressources près de chez vous selon la ville et le type de soutien, ou consultez les dispositifs destinés aux enfants, aux personnes réfugiées et aux demandeurs d’asile." })}</p>
        </header>
        <div className="resource-grid">
          {supportDirectory.map((item) => (
            <article className="resource-card" key={item.key}>
              <h3>{value(lang, item.title)}</h3>
              <p>{value(lang, item.detail)}</p>
              <OfficialSource lang={lang} title={value(lang, { ar: "فتح المورد", fr: "Consulter la ressource" })} url={item.url[lang]} />
            </article>
          ))}
        </div>
        <p className="report-note">{value(lang, { ar: "قد تتغير الأرقام والخدمات وساعات الاستقبال؛ تحققي مباشرة من الجهة قبل التنقل. لا تعني الإحالة إلى هذه الموارد وجود شراكة مع الجمعية.", fr: "Les coordonnées, services et horaires peuvent changer : vérifiez-les auprès de la structure avant de vous déplacer. Ces liens n’indiquent pas un partenariat avec l’association." })}</p>
      </section>

      <section className="content-section help-structures">
        <SectionHeading
          title={value(lang, { ar: "مؤسسات وموارد للتوجيه", fr: "Structures et dispositifs d’orientation" })}
          description={value(lang, {
            ar: "تتوزع مهام الاستقبال والحماية والعلاج والتوجيه بين مؤسسات مختلفة؛ وتختلف الخدمات بحسب الجهة والمكان.",
            fr: "L’accueil, la protection, les soins et l’orientation relèvent de plusieurs acteurs ; les services varient selon l’institution et le lieu.",
          })}
        />
        <IllustratedCards items={researchContent.institutions} lang={lang} className="illustration-grid illustration-grid--two" />
        <aside className="resource-note">
          <h3>{value(lang, reportingLinks.title)}</h3>
          <p>{value(lang, reportingLinks.detail)}</p>
          <OfficialSource lang={lang} title={value(lang, serviceSources.womenServices.title)} url={reportingLinks.url} />
        </aside>
        <p className="report-note">
          {value(lang, {
            ar: "تشير الصفحة الوزارية إلى وجود أكثر من 65 مؤسسة متعددة الوظائف للنساء تقدم خدمات اجتماعية وإنصات ومواكبة وتمكين. تحققي من اللائحة الرسمية لمعرفة المتاح محليًا.",
            fr: "La page ministérielle indique plus de 65 établissements multifonctionnels des femmes proposant aide sociale, écoute, accompagnement et autonomisation. Consultez la liste officielle pour connaître l’offre locale.",
          })}{" "}
          <OfficialSource lang={lang} title={value(lang, serviceSources.womenCentres.title)} url={serviceSources.womenCentres.url} />
        </p>
      </section>

      {helpCategories.map((group) => (
        <section
          className={`help-group help-group--${group.key}`}
          key={group.key}
          id={group.key === "danger" ? "emergency-resources" : undefined}
        >
          <p className="help-group__eyebrow">
            {group.key === "danger"
              ? value(lang, { ar: "أولًا", fr: "En premier" })
              : value(lang, { ar: "حسب الحاجة", fr: "Selon le besoin" })}
          </p>
          <SectionHeading
            title={value(lang, group.title)}
            description={value(lang, group.description)}
          />
          <div className="resource-grid">
            {group.resources.map((resource) => (
              <ResourceCard key={resource.title.fr} lang={lang} resource={resource} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function HackathonPage({ lang }: { lang: Locale }) {
  const fields = [
    { key: "associationName", title: { ar: "اسم الجمعية", fr: "Nom de l’association" } },
    { key: "date", title: { ar: "التاريخ", fr: "Date" } },
    { key: "venue", title: { ar: "المكان", fr: "Lieu" } },
    { key: "organizer", title: { ar: "المنظم", fr: "Organisateur" } },
  ] as const;
  const availableFields = fields
    .map((field) => ({ title: value(lang, field.title), value: hackathonContent.fields[field.key] }))
    .filter((field) => field.value.trim().length > 0);

  return (
    <div className="page-container">
      <PageHeading
        lang={lang}
        eyebrow={value(lang, { ar: "فكرة المشروع", fr: "Présentation du projet" })}
        title={value(lang, hackathonContent.title)}
        description={value(lang, {
          ar: "مشروع تحمله جمعية الشباب للأعمال الاجتماعية والصحية، ويهدف إلى تقريب المعلومة والموارد الرسمية من النساء والفتيات في المغرب.",
          fr: "Un projet porté par l’AJASS pour rapprocher l’information et les ressources officielles des femmes et des filles au Maroc.",
        })}
      />

      <p className="hackathon-carrier"><strong>AJASS</strong> · {value(lang, associationConfig.officialName)}</p>

      <section className="content-section hackathon-layout">
        {[hackathonContent.problem, hackathonContent.solution, hackathonContent.impact].map((item) => (
          <article className="axis-card" key={item.title.fr}>
            <h2>{value(lang, item.title)}</h2>
            <p>{value(lang, item.text)}</p>
          </article>
        ))}
      </section>

      <section className="content-section" aria-labelledby="journey-title">
        <SectionHeading title={value(lang, hackathonContent.journeyTitle)} />
        <ol className="hackathon-steps" id="journey-title">
          {hackathonContent.journey.map((step) => <li key={step.fr}>{value(lang, step)}</li>)}
        </ol>
      </section>

      {availableFields.length > 0 ? (
        <section className="content-section">
          <h2>{value(lang, { ar: "تفاصيل الهاكاثون", fr: "Informations sur le hackathon" })}</h2>
          <dl className="event-details">
            {availableFields.map((field) => (
              <div className="event-detail" key={field.title}>
                <dt>{field.title}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <div className="button-row">
        {hackathonContent.fields.scheduleUrl.trim().length > 0 ? (
          <Button asChild variant="outline">
            <a href={hackathonContent.fields.scheduleUrl} target="_blank" rel="noreferrer">
              {value(lang, { ar: "عرض البرنامج", fr: "Voir le programme" })}
              <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        ) : null}
        {hackathonContent.fields.registrationUrl.trim().length > 0 ? (
          <Button asChild>
            <a href={hackathonContent.fields.registrationUrl} target="_blank" rel="noreferrer">
              {value(lang, { ar: "التسجيل", fr: "S’inscrire" })}
              <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function AssociationPage({ lang }: { lang: Locale }) {
  return (
    <>
      <div className="page-container">
        <PageHeading
          lang={lang}
          eyebrow={value(lang, { ar: "المهمة ومحاور العمل", fr: "Mission et axes d’action" })}
          title={value(lang, { ar: "من نحن", fr: "L’association" })}
          description={value(lang, {
            ar: "مبادرة للتوعية والوقاية والتوجيه، تعطي الأولوية للمعلومة الواضحة واحترام اختيارات النساء والفتيات.",
            fr: "Une démarche d’information, de prévention et d’orientation qui privilégie la clarté et le respect des choix des femmes et des filles.",
          })}
        />

        <section className="association-identity" aria-label="AJASS">
          <img
            src={fullAssociationLogo}
            alt="AJASS — Association des jeunes pour les actions sociales et sanitaires — جمعية الشباب للأعمال الاجتماعية والصحية"
          />
          <div>
            <h2>AJASS</h2>
            <p>{value(lang, {
              ar: "جمعية الشباب للأعمال الاجتماعية والصحية. تندرج هذه المبادرة حول مكافحة العنف ضد النساء والفتيات ضمن مجالات عمل الجمعية الاجتماعية والصحية الأوسع.",
              fr: "L’Association des jeunes pour les actions sociales et sanitaires. Cette initiative consacrée à la lutte contre les violences faites aux femmes et aux filles s’inscrit dans le cadre plus large des actions sociales et sanitaires de l’association.",
            })}</p>
          </div>
        </section>

        <section className="content-section">
          <SectionHeading
            title={value(lang, { ar: "رسالتنا", fr: "Notre mission" })}
            description={interfaceText[lang].mission}
          />
          <div className="axis-grid">
            {associationConfig.axes.map((axis) => (
              <article className="axis-card" key={axis.title.fr}>
                <span className="axis-card__icon" aria-hidden="true"><Sparkles size={20} /></span>
                <h3>{value(lang, axis.title)}</h3>
                <p>{value(lang, axis.detail)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section">
          <SectionHeading
            title={value(lang, { ar: "العنف ضد النساء في المغرب: إطار مفاهيمي وقانوني واجتماعي وآليات الوقاية وآفاق المكافحة", fr: "La violence à l’égard des femmes au Maroc : cadre conceptuel, juridique et social, mécanismes de prévention et perspectives de lutte" })}
            description={value(lang, {
              ar: "مع الإشارة إلى مؤلفات العمل المرجعي كما وردت في الملف المقدم.",
              fr: "Travail de référence réalisé par Jannat Gheziel Kanjaa, Aicha Arhmane et Malak Oubalkheir. Ses principaux repères sont repris et illustrés dans les pages thématiques du site.",
            })}
          />
          {associationConfig.authors.map((author) => (
            <div className="author-credit" key={author}>
              <MessageCircleHeart aria-hidden="true" size={19} />
              <span>{author}</span>
            </div>
          ))}
        </section>
      </div>

      <section className="method-band">
        <div className="page-container">
          <p className="section-kicker">{value(lang, { ar: "الشفافية", fr: "Transparence" })}</p>
          <h2>{value(lang, { ar: "المصادر والمنهجية", fr: "Sources et méthodologie" })}</h2>
          <p>{value(lang, associationConfig.method)}</p>
          <div className="report-subsection">
            <h3>{value(lang, { ar: "خطوات البحث والتحقق", fr: "Démarche de recherche et de vérification" })}</h3>
            <IllustratedCards items={researchContent.researchMethods} lang={lang} className="illustration-grid illustration-grid--two" />
          </div>
          <figure className="report-stat">
            <figcaption>
              <h3>{value(lang, researchContent.statistic.title)}</h3>
              <p>{value(lang, researchContent.statistic.label)}</p>
            </figcaption>
            <div className="report-stat__rows" role="img" aria-label={value(lang, researchContent.statistic.label)}>
              {researchContent.statistic.values.map((item) => (
                <div className="report-stat__row" key={item.year}>
                  <span className="report-stat__year">{item.year}</span>
                  <span className="report-stat__track"><span style={{ width: item.width }} /></span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <p className="report-stat__note">{value(lang, researchContent.statistic.note)}</p>
          </figure>
          <ul className="source-list">
            <li><OfficialSource lang={lang} title={value(lang, legalSources.constitution.title)} url={legalSources.constitution.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, legalSources.law.title)} url={legalSources.law.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, serviceSources.womenServices.title)} url={serviceSources.womenServices.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, emergencySource.title)} url={emergencySource.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, { ar: "المندوبية السامية للتخطيط — تقرير الكرامة والمساواة", fr: "HCP — Rapport Dignité et égalité, population et développement au Maroc" })} url="https://www.hcp.ma/file/240229/" /></li>
          </ul>
          <p className="section-lead">
            <CircleHelp aria-hidden="true" size={18} /> {value(lang, {
              ar: "للمساعدة العملية، راجعي الموارد الموثقة حسب الحاجة.",
              fr: "Pour accéder aux ressources, consultez la page d’aide classée par besoin.",
            })}
          </p>
          <Button asChild size="lg" variant="outline">
            <Link to={pagePaths.help} search={{ lang }}>
              {interfaceText[lang].help}
              {lang === "ar" ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
