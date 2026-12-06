export type Locale = "ar" | "fr";

export const pagePaths = {
  home: "/",
  violence: "/violences",
  rights: "/droits-protection",
  prevention: "/prevention-accompagnement",
  help: "/aide",
  hackathon: "/hackathon",
  about: "/association",
} as const;

export type PageKey = keyof typeof pagePaths;
export type PagePath = (typeof pagePaths)[PageKey];

export function validateLocaleSearch(search: Record<string, unknown>) {
  return { lang: search["lang"] === "fr" ? ("fr" as const) : ("ar" as const) };
}

export const interfaceText = {
  ar: {
    shortBrand: "AJASS",
    associationName: "جمعية الشباب للأعمال الاجتماعية والصحية",
    skip: "انتقل إلى المحتوى",
    language: "لغة الموقع",
    navLabel: "التنقل الرئيسي",
    footerLabel: "روابط الصفحات",
    help: "طلب المساعدة",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    source: "المصدر الرسمي",
    readMore: "اقرأ المزيد",
    directions: "الاتجاه إلى الخدمة",
    call: "اتصال",
    explore: "اكتشفي المزيد",
    mission: "مبادرة من جمعية الشباب للأعمال الاجتماعية والصحية للتوعية بالعنف ضد النساء والفتيات في المغرب وتيسير الوصول إلى موارد المساعدة.",
    navigation: {
      home: "الرئيسية",
      violence: "فهم العنف",
      rights: "الحقوق والحماية",
      prevention: "الوقاية والمواكبة",
      help: "طلب المساعدة",
      hackathon: "الهاكاثون",
      about: "من نحن",
    },
  },
  fr: {
    shortBrand: "AJASS",
    associationName: "Association des jeunes pour les actions sociales et sanitaires",
    skip: "Aller au contenu",
    language: "Langue du site",
    navLabel: "Navigation principale",
    footerLabel: "Liens des pages",
    help: "Trouver de l’aide",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    source: "Source officielle",
    readMore: "En savoir plus",
    directions: "Voir le service",
    call: "Appeler",
    explore: "Découvrir",
    mission: "Une initiative de l’AJASS pour sensibiliser aux violences faites aux femmes et aux filles au Maroc et faciliter l’accès aux ressources d’aide.",
    navigation: {
      home: "Accueil",
      violence: "Comprendre les violences",
      rights: "Droits et protection",
      prevention: "Prévention et accompagnement",
      help: "Trouver de l’aide",
      hackathon: "Hackathon",
      about: "L’association",
    },
  },
} as const;

export const pageMeta = {
  home: {
    ar: {
      title: "AJASS | حياة خالية من العنف للنساء والفتيات بالمغرب",
      description: "معلومات مبسطة بالعربية والفرنسية لفهم العنف والحقوق وطرق الوصول إلى الدعم في المغرب.",
    },
    fr: {
      title: "AJASS | Pour une vie sans violence au Maroc",
      description: "Des repères bilingues pour comprendre les violences, les droits et les ressources d’aide au Maroc.",
    },
  },
  violence: {
    ar: {
      title: "AJASS | فهم العنف ضد النساء والفتيات",
      description: "تعريفات مبسطة وأمثلة محترمة لأشكال العنف الجسدي والنفسي والجنسي والاقتصادي والرقمي والاجتماعي.",
    },
    fr: {
      title: "AJASS | Comprendre les violences faites aux femmes",
      description: "Des définitions accessibles et des exemples respectueux des six formes de violence.",
    },
  },
  rights: {
    ar: {
      title: "AJASS | الحقوق والحماية القانونية بالمغرب",
      description: "مرجع مبسط للقانون 103-13 والدستور وخلايا التكفل وأدوار الاستماع والرعاية والتوجيه والعدالة.",
    },
    fr: {
      title: "AJASS | Droits et protection juridique des femmes au Maroc",
      description: "Repères sur la loi 103-13, la Constitution et les cellules de prise en charge au Maroc.",
    },
  },
  prevention: {
    ar: {
      title: "AJASS | الوقاية والمواكبة الاجتماعية",
      description: "مستويات الوقاية الثلاثة ومسار عملي من الاستقبال والإنصات إلى التوجيه والمتابعة.",
    },
    fr: {
      title: "AJASS | Prévention et accompagnement social",
      description: "Les trois niveaux de prévention et les quatre étapes d’un accompagnement social respectueux.",
    },
  },
  help: {
    ar: {
      title: "AJASS | طلب المساعدة ومواردها في المغرب",
      description: "موارد رسمية حسب الحاجة: الخطر الفوري، الإنصات، الرعاية الصحية والتوجيه الاجتماعي أو القانوني.",
    },
    fr: {
      title: "AJASS | Trouver de l’aide au Maroc",
      description: "Des ressources officielles pour les urgences, l’écoute, les soins et l’orientation juridique ou sociale.",
    },
  },
  hackathon: {
    ar: {
      title: "AJASS | هاكاثون لمناهضة العنف والمشروع",
      description: "فكرة مشروع رقمي مغربي يسهّل فهم العنف والوصول إلى مورد دعم موثوق.",
    },
    fr: {
      title: "AJASS | Hackathon contre les violences",
      description: "Le parcours d’un projet bilingue qui facilite la compréhension des violences et l’accès au soutien.",
    },
  },
  about: {
    ar: {
      title: "AJASS | عن الجمعية ومنهجية المشروع",
      description: "رسالة العمل ومحاوره ومصادر المعلومات ومنهجية توثيق الأرقام والمراجع.",
    },
    fr: {
      title: "AJASS | L’association et les sources du projet",
      description: "La mission, les axes d’action, les autrices du travail de référence et la méthode éditoriale.",
    },
  },
} as const satisfies Record<PageKey, Record<Locale, { title: string; description: string }>>;

export function getRouteHead(page: PageKey, lang: Locale) {
  const meta = pageMeta[page][lang];
  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export const homeContent = {
  title: {
    ar: "من أجل حياة خالية من العنف",
    fr: "Pour une vie sans violence",
  },
  intro: {
    ar: "مبادرة من جمعية الشباب للأعمال الاجتماعية والصحية للتعريف بالعنف ضد النساء والفتيات في المغرب وتسهيل الوصول إلى موارد الدعم.",
    fr: "Une initiative de l’AJASS pour comprendre les violences faites aux femmes et aux filles au Maroc et trouver des ressources d’aide.",
  },
  exploreTitle: { ar: "معلومات تقرّبك من الدعم", fr: "Des repères qui rapprochent du soutien" },
  exploreIntro: {
    ar: "اختاري الموضوع الذي تحتاجين إليه الآن، وانتقلي مباشرة إلى معلومات واضحة ومصادر موثوقة.",
    fr: "Choisissez le sujet qui vous aide aujourd’hui : des explications claires et des ressources documentées vous attendent.",
  },
  explorationCards: [
    {
      page: "violence",
      title: { ar: "أشكال العنف", fr: "Les formes de violence" },
      detail: { ar: "علامات وأمثلة مبسطة.", fr: "Des repères et des exemples simples." },
    },
    {
      page: "rights",
      title: { ar: "الحقوق والحماية", fr: "Droits et protection" },
      detail: { ar: "نصوص ومؤسسات رسمية.", fr: "Textes et institutions officielles." },
    },
    {
      page: "help",
      title: { ar: "موارد المساعدة", fr: "Les ressources d’aide" },
      detail: {
        ar: "موارد مرتبة حسب الحاجة.",
        fr: "Des ressources selon le besoin.",
      },
    },
    {
      page: "prevention",
      title: { ar: "الوقاية والمواكبة", fr: "Prévention et accompagnement" },
      detail: {
        ar: "ثلاثة مستويات ومسار مواكبة.",
        fr: "Trois niveaux et un parcours d’accompagnement.",
      },
    },
    {
      page: "hackathon",
      title: { ar: "الهاكاثون", fr: "Hackathon" },
      detail: {
        ar: "فكرة رقمية تقرّب المعلومة.",
        fr: "Une idée numérique pour rapprocher l’information.",
      },
    },
    {
      page: "about",
      title: { ar: "من نحن", fr: "L’association" },
      detail: {
        ar: "رسالة الجمعية ومحاور عملها.",
        fr: "Mission et axes de l’association.",
      },
    },
  ] satisfies Array<{
    page: PageKey;
    title: Record<Locale, string>;
    detail: Record<Locale, string>;
  }>,
  hackathonEyebrow: {
    ar: "من أجل وصول أسهل إلى الدعم",
    fr: "Pour un accès plus simple au soutien",
  },
  hackathonTitle: {
    ar: "فكرة رقمية تفتح الطريق نحو المعلومة والإنصات.",
    fr: "Une idée numérique pour rapprocher l’information et l’écoute.",
  },
  hackathonDetail: {
    ar: "تعرّفي على المشروع المقدم في الهاكاثون، وعلى المسار الذي يساعد زائرة الموقع على الوصول إلى مورد مناسب.",
    fr: "Découvrez le projet présenté au hackathon et le parcours qui aide une visiteuse à rejoindre une ressource adaptée.",
  },
} as const;

export const violenceForms = [
  {
    key: "physical",
    title: { ar: "العنف الجسدي", fr: "Violences physiques" },
    definition: {
      ar: "كل سلوك يسبب أذى للجسد أو يهدد السلامة الجسدية.",
      fr: "Un geste ou un comportement qui porte atteinte au corps ou menace l’intégrité physique.",
    },
    example: {
      ar: "مثال: الدفع أو منع شخص من التحرك بحرية.",
      fr: "Exemple : pousser quelqu’un ou l’empêcher de se déplacer librement.",
    },
  },
  {
    key: "psychological",
    title: { ar: "العنف النفسي", fr: "Violences psychologiques" },
    definition: {
      ar: "أقوال أو أفعال متكررة تهدف إلى التخويف أو الإهانة أو التحكم في الاختيارات.",
      fr: "Des paroles ou des actes répétés qui intimident, humilient ou contrôlent les choix d’une personne.",
    },
    example: {
      ar: "مثال: الإهانة باستمرار أو فرض مراقبة دائمة.",
      fr: "Exemple : rabaisser régulièrement une personne ou surveiller chacun de ses déplacements.",
    },
  },
  {
    key: "sexual",
    title: { ar: "العنف الجنسي", fr: "Violences sexuelles" },
    definition: {
      ar: "أي تصرف أو كلام ذي طابع جنسي يقع دون موافقة حرة.",
      fr: "Tout acte ou comportement à caractère sexuel imposé sans consentement libre.",
    },
    example: {
      ar: "مثال: ضغط أو ملامسة غير مرغوب فيها.",
      fr: "Exemple : exercer une pression ou imposer un contact non désiré.",
    },
  },
  {
    key: "economic",
    title: { ar: "العنف الاقتصادي", fr: "Violences économiques" },
    definition: {
      ar: "التحكم في المال أو الموارد أو فرص العمل بما يحدّ من الاستقلال.",
      fr: "Contrôler l’argent, les ressources ou l’accès au travail d’une manière qui limite l’autonomie.",
    },
    example: {
      ar: "مثال: منع امرأة من العمل أو الاستيلاء على دخلها.",
      fr: "Exemple : empêcher une femme de travailler ou garder son salaire sans son accord.",
    },
  },
  {
    key: "digital",
    title: { ar: "العنف الرقمي", fr: "Violences numériques" },
    definition: {
      ar: "المضايقة أو التهديد أو المراقبة باستعمال الهاتف أو الوسائط الرقمية.",
      fr: "Harceler, menacer ou surveiller une personne au moyen d’un téléphone ou d’outils numériques.",
    },
    example: {
      ar: "مثال: نشر صورة خاصة دون موافقة صاحبتها.",
      fr: "Exemple : publier une photo privée sans l’accord de la personne concernée.",
    },
  },
  {
    key: "social",
    title: { ar: "العنف الاجتماعي", fr: "Violences sociales" },
    definition: {
      ar: "فرض العزلة أو تقييد المشاركة في الدراسة أو العمل أو الحياة العامة.",
      fr: "Isoler une personne ou restreindre sa participation aux études, au travail ou à la vie publique.",
    },
    example: {
      ar: "مثال: منع شخص من التواصل مع أسرته أو أصدقائه.",
      fr: "Exemple : empêcher une personne de voir ses proches ou de participer à la vie collective.",
    },
  },
] as const;

export const contextLocations = [
  { ar: "داخل الأسرة", fr: "Dans la famille" },
  { ar: "في الفضاء العام", fr: "Dans l’espace public" },
  { ar: "في مكان العمل أو الدراسة", fr: "Au travail ou dans les études" },
  { ar: "عبر الإنترنت", fr: "En ligne" },
] as const;

export const effectsAndBarriers = {
  effectsTitle: { ar: "آثار محتملة", fr: "Conséquences possibles" },
  effects: [
    { ar: "تأثيرات على الصحة والشعور بالأمان.", fr: "Des effets sur la santé et le sentiment de sécurité." },
    { ar: "تراجع الاستقلالية أو صعوبة مواصلة الدراسة والعمل.", fr: "Une autonomie fragilisée ou des difficultés à poursuivre les études et le travail." },
    { ar: "اضطراب العلاقات والثقة بالنفس.", fr: "Des répercussions sur les relations et la confiance en soi." },
  ],
  barriersTitle: { ar: "عوائق قد تصعّب طلب الدعم", fr: "Ce qui peut freiner la demande d’aide" },
  barriers: [
    { ar: "الخوف من اللوم أو عدم التصديق.", fr: "La peur d’être jugée ou de ne pas être crue." },
    { ar: "ضغوط أسرية أو مادية أو اجتماعية.", fr: "Des pressions familiales, financières ou sociales." },
    { ar: "عدم معرفة الجهات التي يمكن التوجه إليها.", fr: "Ne pas savoir à quel service s’adresser." },
  ],
  note: {
    ar: "تختلف التجارب من شخص إلى آخر. المسؤولية عن العنف تقع على مرتكبه، وليس على من تعرضت له.",
    fr: "Chaque expérience est différente. La responsabilité des violences appartient à leur auteur, jamais à la personne qui les subit.",
  },
} as const;

export const legalSources = {
  constitution: {
    title: { ar: "دستور المملكة المغربية — طبعة 2011", fr: "Constitution du Royaume du Maroc — édition 2011" },
    url: "http://www.sgg.gov.ma/Portals/0/publications/PDFs/12.pdf",
    description: {
      ar: "يرسي الدستور مبادئ المساواة والكرامة وحماية الحقوق. تعرض هذه الصفحة تذكيرًا عامًا دون تفسير قانوني فردي.",
      fr: "La Constitution pose des principes d’égalité, de dignité et de protection des droits. Cette page en donne un repère général, sans interprétation juridique individuelle.",
    },
  },
  law: {
    title: { ar: "القانون رقم 103.13 المتعلق بمحاربة العنف ضد النساء", fr: "Loi n° 103.13 relative à la lutte contre la violence à l’égard des femmes" },
    url: "https://social.gov.ma/loi-n-103-13-relative-a-la-lutte-contre-la-violence-a-legard-des-femmes/",
    description: {
      ar: "دخل القانون حيز التنفيذ في شتنبر 2018، ويرتكز على الوقاية والحماية ومكافحة الإفلات من العقاب والتكفل.",
      fr: "Entrée en vigueur en septembre 2018, la loi articule la prévention, la protection, la lutte contre l’impunité et la prise en charge.",
    },
  },
} as const;

export const supportRoles = [
  {
    title: { ar: "الاستقبال والإنصات", fr: "Accueil et écoute" },
    description: { ar: "الاستماع إلى الحاجة الأولية باحترام ودون إصدار أحكام.", fr: "Accueillir la parole et comprendre le besoin, avec respect et sans jugement." },
  },
  {
    title: { ar: "التوجيه", fr: "Orientation" },
    description: { ar: "توضيح الخيارات وربط الشخص بالجهة الأنسب حسب الحاجة.", fr: "Présenter les options et mettre en lien avec le service adapté à la situation." },
  },
  {
    title: { ar: "الرعاية الصحية", fr: "Soins" },
    description: { ar: "تقييم صحي أو نفسي لدى مهنيين مختصين، حسب الحالة.", fr: "Une évaluation médicale ou psychologique par des professionnels, selon le besoin." },
  },
  {
    title: { ar: "الوصول إلى العدالة", fr: "Accès à la justice" },
    description: { ar: "التعرف على المسارات القضائية والخدمات المختصة دون وعد بنتيجة محددة.", fr: "S’informer sur les démarches judiciaires et les services compétents, sans promesse de résultat." },
  },
] as const;

export const preventionLevels = [
  {
    title: { ar: "الوقاية الأولية", fr: "Prévention primaire" },
    description: {
      ar: "التحرك قبل وقوع العنف بتعزيز المساواة والتوعية بالسلوكيات غير المقبولة.",
      fr: "Agir avant que les violences ne surviennent, en promouvant l’égalité et en questionnant les comportements qui les banalisent.",
    },
    example: { ar: "مثال: ورشة مدرسية حول الموافقة والاحترام.", fr: "Exemple : un atelier en milieu scolaire sur le consentement et le respect." },
  },
  {
    title: { ar: "الوقاية الثانوية", fr: "Prévention secondaire" },
    description: {
      ar: "التعرف المبكر على مؤشرات الخطر وتسهيل طلب المساعدة قبل تفاقم الوضع.",
      fr: "Repérer tôt les signes de risque et rendre l’aide accessible avant que la situation ne s’aggrave.",
    },
    example: { ar: "مثال: توفير نقطة إنصات وإحالة بسرية مناسبة.", fr: "Exemple : proposer un point d’écoute et orienter vers un service adapté." },
  },
  {
    title: { ar: "الوقاية الثالثية", fr: "Prévention tertiaire" },
    description: {
      ar: "الحد من تكرار العنف وآثاره عبر المواكبة والرعاية والمتابعة.",
      fr: "Limiter la répétition des violences et leurs effets grâce à l’accompagnement, aux soins et au suivi.",
    },
    example: { ar: "مثال: تنسيق متابعة اجتماعية بعد الإحالة.", fr: "Exemple : organiser un suivi social après une orientation." },
  },
] as const;

export const accompanimentSteps = [
  {
    title: { ar: "الاستقبال والإنصات", fr: "Accueil et écoute" },
    description: { ar: "بناء علاقة ثقة، والإنصات دون أحكام مع احترام الكرامة والسرية.", fr: "Créer une relation de confiance, écouter sans jugement et respecter la dignité et la confidentialité." },
  },
  {
    title: { ar: "التقييم", fr: "Évaluation" },
    description: { ar: "فهم الوضع الأسري والاقتصادي والنفسي والاجتماعي وتحديد الأولويات والموارد بمشاركة المعنية.", fr: "Analyser la situation familiale, économique, psychologique et sociale, puis identifier les priorités et ressources avec la personne concernée." },
  },
  {
    title: { ar: "التوجيه", fr: "Orientation" },
    description: { ar: "توجيه المرأة نحو الخدمات الصحية والقضائية ومراكز الإنصات والجمعيات المتخصصة بحسب حاجتها.", fr: "Orienter selon les besoins vers les structures de santé, les services judiciaires, les centres d’écoute ou les associations spécialisées." },
  },
  {
    title: { ar: "المتابعة", fr: "Suivi" },
    description: { ar: "مواكبة الخطوات نحو الاستقلالية وإعادة الاندماج الاجتماعي وتكييف المسار حسب تطور الحاجة.", fr: "Accompagner les démarches, soutenir l’autonomie et la réinsertion sociale, puis adapter le parcours à l’évolution des besoins." },
  },
] as const;

export const emergencySource = {
  title: { ar: "فرنسا الدبلوماسية — معلومات الاتصال بالمغرب", fr: "France Diplomatie — Contacts utiles au Maroc" },
  url: "https://www.diplomatie.gouv.fr/fr/information-par-pays/maroc/conseils-aux-voyageurs-contacts-utiles",
};

export const serviceSources = {
  womenServices: {
    title: { ar: "وزارة التضامن والإدماج الاجتماعي والأسرة — خدمات النساء", fr: "Ministère de la Solidarité — Services destinés aux femmes" },
    url: "https://social.gov.ma/services-destines-aux-femmes/",
  },
  womenCentres: {
    title: { ar: "وزارة التضامن — المؤسسات متعددة الوظائف للنساء", fr: "Ministère de la Solidarité — Établissements multifonctionnels" },
    url: "https://social.gov.ma/espaces-multifonctionnels/",
  },
  listening: {
    title: { ar: "وزارة التضامن — منصة كلنا معك", fr: "Ministère de la Solidarité — Plateforme Koulouna Maak" },
    url: "https://social.gov.ma/wp-content/uploads/2023/09/%D9%83%D9%84%D9%86%D8%A7-%D9%85%D8%B9%D9%83.pdf",
  },
  legal: { title: legalSources.law.title, url: legalSources.law.url },
} as const;

export const helpCategories = [
  {
    key: "danger",
    title: { ar: "خطر فوري", fr: "Danger immédiat" },
    description: { ar: "اختاري رقم الخدمة المناسبة لمكانك.", fr: "Choisissez le service adapté à votre lieu de situation." },
    resources: [
      {
        title: { ar: "الشرطة — داخل المدن", fr: "Police secours — en ville" },
        role: { ar: "للتدخل عند الخطر الفوري داخل المجال الحضري.", fr: "Pour demander une intervention en cas de danger immédiat en zone urbaine." },
        area: { ar: "المدن", fr: "En ville" },
        phone: "19",
        source: emergencySource,
      },
      {
        title: { ar: "الدرك الملكي — خارج المدن", fr: "Gendarmerie royale — hors agglomération" },
        role: { ar: "للتواصل مع الدرك الملكي خارج المجال الحضري.", fr: "Pour joindre la Gendarmerie royale hors des agglomérations." },
        area: { ar: "خارج المدن", fr: "Hors agglomération" },
        phone: "177",
        source: emergencySource,
      },
      {
        title: { ar: "الوقاية المدنية", fr: "Protection civile" },
        role: { ar: "لخدمات الإنقاذ والإغاثة عند الضرورة.", fr: "Pour solliciter les secours de la Protection civile." },
        area: { ar: "المغرب", fr: "Maroc" },
        phone: "15",
        source: emergencySource,
      },
    ],
  },
  {
    key: "talk",
    title: { ar: "التحدث إلى شخص مختص", fr: "Parler à quelqu’un" },
    description: { ar: "الإنصات والدعم والتوجيه دون إدراج أي بيانات شخصية في هذا الموقع.", fr: "Une ressource d’écoute, de soutien et d’orientation ; ce site ne recueille aucune donnée personnelle." },
    resources: [
      {
        title: { ar: "منصة كلنا معك — 8350", fr: "Plateforme Koulouna Maak — 8350" },
        role: { ar: "الإنصات والدعم والتوجيه للنساء والفتيات في وضعية هشة.", fr: "Écoute, soutien et orientation des femmes et des filles en situation de vulnérabilité." },
        area: { ar: "المغرب — تفاصيل الخدمة في المصدر الرسمي.", fr: "Maroc — modalités détaillées dans la source officielle." },
        phone: "8350",
        source: serviceSources.listening,
      },
    ],
  },
  {
    key: "care",
    title: { ar: "تلقي الرعاية", fr: "Recevoir des soins" },
    description: { ar: "الرعاية الصحية يقدّمها مهنيون ومؤسسات صحية مختصة.", fr: "Les soins sont assurés par des professionnels et des structures de santé compétentes." },
    resources: [
      {
        title: { ar: "المؤسسات الصحية المختصة", fr: "Structures de santé compétentes" },
        role: { ar: "التوجه إلى المؤسسة الصحية المناسبة للحاجة وطلب معلومات عن خلية التكفل إن وُجدت.", fr: "S’adresser à une structure de santé adaptée et demander les modalités de prise en charge disponibles localement." },
        area: { ar: "بحسب المؤسسة والخدمات المتاحة محليًا.", fr: "Selon la structure et les services accessibles localement." },
        source: serviceSources.legal,
      },
    ],
  },
  {
    key: "orientation",
    title: { ar: "توجيه قانوني أو اجتماعي", fr: "Orientation juridique ou sociale" },
    description: { ar: "مؤسسات ومراكز رسمية توضح مسارات الإنصات والمواكبة والتوجيه.", fr: "Des structures et services officiels renseignent sur l’écoute, l’accompagnement et l’orientation." },
    resources: [
      {
        title: { ar: "المؤسسات متعددة الوظائف للنساء", fr: "Établissements multifonctionnels des femmes" },
        role: { ar: "تقدم خدمات اجتماعية وإنصات ومواكبة للنساء، ومنهن النساء ضحايا العنف.", fr: "Proposent des services sociaux, d’écoute et d’accompagnement, notamment aux femmes victimes de violence." },
        area: { ar: "موزعة على المستوى الوطني؛ يُرجى مراجعة اللائحة الرسمية للمراكز.", fr: "Présentes dans différentes régions ; consulter la liste officielle des espaces." },
        source: serviceSources.womenCentres,
      },
      {
        title: { ar: "نقاط الاتصال الرسمية في حالة العنف", fr: "Points de contact officiels en cas de violence" },
        role: { ar: "صفحة حكومية تجمع معلومات الاتصال وموارد التكفل المتاحة.", fr: "Une page ministérielle qui présente des contacts et ressources de prise en charge." },
        area: { ar: "المغرب", fr: "Maroc" },
        source: serviceSources.womenServices,
      },
      {
        title: { ar: "منصة النيابة العامة للتبليغ عن العنف ضد النساء", fr: "Plateforme de signalement du Ministère public" },
        role: { ar: "تدرجها الوزارة المكلفة بالتضامن ضمن نقاط الاتصال الرسمية. راجعي الصفحة الوزارية لمعرفة كيفيات الولوج إلى الخدمة.", fr: "Référencée parmi les points de contact par le ministère chargé de la Solidarité. Consultez sa page pour accéder au service et vérifier ses modalités." },
        area: { ar: "المغرب — عبر صفحة الوزارة الرسمية", fr: "Maroc — via la page officielle du ministère" },
        source: serviceSources.womenServices,
      },
    ],
  },
] as const;

export const hackathonContent = {
  title: {
    ar: "هاكاثون لمناهضة العنف ضد النساء والفتيات",
    fr: "Hackathon contre les violences faites aux femmes et aux filles",
  },
  problem: {
    title: { ar: "التحدي", fr: "Le problème" },
    text: {
      ar: "قد يصعب العثور بسرعة على معلومات مفهومة عن العنف والحقوق والجهات التي تقدم الدعم.",
      fr: "Il peut être difficile de trouver rapidement des informations compréhensibles sur les violences, les droits et les services d’aide.",
    },
  },
  solution: {
    title: { ar: "الحل المقترح", fr: "La solution proposée" },
    text: {
      ar: "موقع ثنائي اللغة يجمع تعريفات مبسطة ومراجع رسمية وموارد مرتبة حسب الحاجة، دون حسابات أو جمع بيانات حساسة.",
      fr: "Un site bilingue qui rassemble des explications courtes, des références officielles et des ressources par besoin, sans compte ni collecte de données sensibles.",
    },
  },
  impact: {
    title: { ar: "الأثر المنتظر", fr: "L’impact attendu" },
    text: {
      ar: "تسهيل الوصول إلى المعلومة، ودعم الاختيار الواعي، وتقريب الموارد الموثوقة من النساء والفتيات.",
      fr: "Faciliter l’accès à l’information, soutenir des choix éclairés et rapprocher les ressources fiables des femmes et des filles.",
    },
  },
  journeyTitle: { ar: "مسار زائرة على هاتفها", fr: "Le parcours d’une visiteuse sur son téléphone" },
  journey: [
    { ar: "تفتح الموقع بالعربية على هاتفها.", fr: "Elle ouvre le site en arabe sur son téléphone." },
    { ar: "تتعرف على شكل من أشكال العنف من خلال تعريف ومثال بسيط.", fr: "Elle identifie une forme de violence grâce à une définition et un exemple simple." },
    { ar: "تصل إلى مورد مساعدة مناسب لحاجتها ومرفق بمصدر رسمي.", fr: "Elle rejoint une ressource adaptée à son besoin, avec une source officielle." },
  ],
  fields: {
    associationName: "AJASS",
    date: "",
    venue: "",
    organizer: "",
    scheduleUrl: "",
    registrationUrl: "",
  },
} as const;

export const associationConfig = {
  officialName: {
    ar: "جمعية الشباب للأعمال الاجتماعية والصحية",
    fr: "Association des jeunes pour les actions sociales et sanitaires",
  },
  mission: interfaceText.ar.mission,
  axes: [
    {
      title: { ar: "التوعية", fr: "Sensibilisation" },
      detail: { ar: "تقديم معلومات مبسطة عن الحقوق وأشكال العنف.", fr: "Rendre accessibles les informations sur les droits et les formes de violence." },
    },
    {
      title: { ar: "الوقاية", fr: "Prévention" },
      detail: { ar: "تعزيز ثقافة المساواة والاحترام والتدخل المبكر.", fr: "Promouvoir l’égalité, le respect et le repérage précoce." },
    },
    {
      title: { ar: "التوجيه", fr: "Orientation" },
      detail: { ar: "إرشاد النساء والفتيات نحو موارد موثوقة تناسب حاجتهن.", fr: "Orienter les femmes et les filles vers des ressources fiables, selon leurs besoins." },
    },
  ],
  authors: ["Jannat Gheziel Kanjaa", "Aicha Arhmane", "Malak Oubalkheir"],
  method: {
    ar: "تُقدَّم المعلومات في صيغة مبسطة مع روابط للمصادر الرسمية. لا تُعرض إحصاءات عامة عن انتشار العنف دون تحديد الجهة والسنة والفئة المدروسة والمصدر.",
    fr: "Les informations sont synthétisées et renvoient à des sources officielles. Aucun chiffre de prévalence n’est publié sans préciser l’organisme, l’année, la population étudiée et la source.",
  },
} as const;
