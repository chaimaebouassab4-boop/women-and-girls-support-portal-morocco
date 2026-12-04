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
  ShieldAlert,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  accompanimentSteps,
  associationConfig,
  contextLocations,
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
import solidarityPhoto from "@/assets/solidarity-support.png";
import fullAssociationLogo from "@/assets/association.jpeg";
import { Link } from "@tanstack/react-router";

type Localized = { ar: string; fr: string };

function value(locale: Locale, text: Localized) {
  return text[locale];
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
              src={solidarityPhoto}
              alt={value(lang, {
                ar: "نساء مغربيات يتحادثن في أجواء هادئة ومساندة.",
                fr: "Des femmes marocaines échangent dans un cadre calme et solidaire.",
              })}
              fetchPriority="high"
            />
          </figure>
        </section>
      </div>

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
                className="route-card"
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

      <section className="home-hackathon">
        <div className="page-container home-hackathon__inner">
          <div>
            <p className="section-kicker">{value(lang, homeContent.hackathonEyebrow)}</p>
            <h2>{value(lang, homeContent.hackathonTitle)}</h2>
            <p>{value(lang, homeContent.hackathonDetail)}</p>
          </div>
          <div>
            <PageLink lang={lang} page="hackathon" variant="secondary" size="lg">
              {text.explore}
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

  return (
    <div className="page-container">
      <PageHeading
        lang={lang}
        eyebrow={value(lang, { ar: "معلومات تحترم التجارب", fr: "Des repères sans jugement" })}
        title={value(lang, { ar: "فهم العنف", fr: "Comprendre les violences" })}
        description={value(lang, {
          ar: "قد يتخذ العنف أشكالًا مختلفة، وقد يحدث في أكثر من سياق. لا تحتاج التجربة إلى أن تبدو بطريقة معينة حتى تستحقي الدعم.",
          fr: "Les violences peuvent prendre différentes formes et survenir dans plusieurs contextes. Aucune expérience n’a besoin de correspondre à un modèle pour mériter d’être entendue.",
        })}
      />

      <section className="content-section" aria-labelledby="forms-title">
        <SectionHeading
          title={value(lang, { ar: "ستة أشكال شائعة", fr: "Six formes à reconnaître" })}
          description={value(lang, {
            ar: "هذه أمثلة للتوعية وليست قائمة شاملة أو بديلًا عن الاستشارة المتخصصة.",
            fr: "Ces exemples servent à sensibiliser ; ils ne constituent ni une liste exhaustive ni un avis spécialisé.",
          })}
        />
        <div className="violence-grid" id="forms-title">
          {violenceForms.map((item) => {
            const Icon = formIcons[item.key];
            return (
              <article className="violence-card" key={item.key}>
                <div className="violence-card__top">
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

      <section className="content-section context-band" aria-labelledby="contexts-title">
        <div className="page-container">
          <SectionHeading
            title={value(lang, { ar: "أين يمكن أن يحدث العنف؟", fr: "Où les violences peuvent-elles survenir ?" })}
            description={value(lang, {
              ar: "قد يحدث داخل الأسرة أو خارجها، حضوريًا أو عبر الوسائط الرقمية.",
              fr: "Elles peuvent avoir lieu dans la famille ou en dehors, en présence ou par l’intermédiaire du numérique.",
            })}
          />
          <ul className="topic-pills" id="contexts-title">
            {contextLocations.map((location) => (
              <li key={location.fr}>{value(lang, location)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section two-column" aria-label={value(lang, { ar: "الآثار والعوائق", fr: "Conséquences et obstacles" })}>
        <div>
          <h2>{value(lang, effectsAndBarriers.effectsTitle)}</h2>
          <ul className="text-list">
            {effectsAndBarriers.effects.map((item) => <li key={item.fr}>{value(lang, item)}</li>)}
          </ul>
        </div>
        <div>
          <h2>{value(lang, effectsAndBarriers.barriersTitle)}</h2>
          <ul className="text-list">
            {effectsAndBarriers.barriers.map((item) => <li key={item.fr}>{value(lang, item)}</li>)}
          </ul>
        </div>
        <p className="section-lead">{value(lang, effectsAndBarriers.note)}</p>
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

      <section className="content-section">
        <SectionHeading
          title={value(lang, { ar: "دور خلايا التكفل", fr: "Le rôle des cellules de prise en charge" })}
          description={value(lang, {
            ar: "تنظم الخلايا التنسيق بين المصالح المختصة لاستقبال النساء وتيسير معرفة المسارات الممكنة. وتختلف الخدمات المتاحة حسب الجهة والمؤسسة.",
            fr: "Les cellules facilitent la coordination entre services compétents, l’accueil et la compréhension des démarches possibles. Les services disponibles varient selon le lieu et la structure.",
          })}
        />
        <OfficialSource lang={lang} title={value(lang, legalSources.law.title)} url={legalSources.law.url} />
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
        <Button asChild variant="outline" size="lg">
          <Link to={pagePaths.help} search={{ lang }}>
            {interfaceText[lang].help}
            {lang === "ar" ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          </Link>
        </Button>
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
          title={value(lang, { ar: "مستويات الوقاية الثلاثة", fr: "Les trois niveaux de prévention" })}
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

      <section className="content-section proposal-band">
        <p className="section-kicker">{value(lang, { ar: "فكرة نشاط مقترحة", fr: "Proposition d’activité" })}</p>
        <h2>{value(lang, { ar: "يوم تحسيسي حول العنف النفسي في المعهد الوطني للعمل الاجتماعي (INAS)", fr: "Une journée de sensibilisation à la violence psychologique à l’INAS" })}</h2>
        <p className="section-lead">
          {value(lang, {
            ar: "مقترح للتوعية والنقاش داخل المعهد الوطني للعمل الاجتماعي؛ ليس إعلانًا عن نشاط مبرمج.",
            fr: "Une proposition de sensibilisation et d’échange à l’Institut national de l’action sociale ; il ne s’agit pas d’une activité annoncée.",
          })}
        </p>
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
          <Button asChild size="sm">
            <a href={`tel:${resource.phone}`} aria-label={`${value(lang, { ar: "اتصال بـ", fr: "Appeler le" })} ${title} ${resource.phone}`}>
              {interfaceText[lang].call} {resource.phone}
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

      <aside className="help-intro">
        <ShieldAlert aria-hidden="true" />
        <p>
          {value(lang, {
            ar: "إذا كان هناك خطر فوري، استعملي رقم الطوارئ المناسب للمكان الذي توجدين فيه، أو توجهي إلى أقرب خدمة مختصة.",
            fr: "En cas de danger immédiat, utilisez le numéro d’urgence correspondant à votre lieu de situation ou adressez-vous au service compétent le plus proche.",
          })}
        </p>
      </aside>

      {helpCategories.map((group) => (
        <section className="help-group" key={group.key}>
          <SectionHeading title={value(lang, group.title)} description={value(lang, group.description)} />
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
            title={value(lang, { ar: "العمل المرجعي", fr: "Travail de référence" })}
            description={value(lang, {
              ar: "مع الإشارة إلى مؤلفات العمل المرجعي كما وردت في الملف المقدم.",
              fr: "Les autrices du travail de référence sont créditées selon les informations communiquées dans le brief.",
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
          <ul className="source-list">
            <li><OfficialSource lang={lang} title={value(lang, legalSources.constitution.title)} url={legalSources.constitution.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, legalSources.law.title)} url={legalSources.law.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, serviceSources.womenServices.title)} url={serviceSources.womenServices.url} /></li>
            <li><OfficialSource lang={lang} title={value(lang, emergencySource.title)} url={emergencySource.url} /></li>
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
