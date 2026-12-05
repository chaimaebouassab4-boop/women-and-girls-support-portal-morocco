import type { Locale } from "@/lib/site-content";

export type LocalizedText = Record<Locale, string>;

export const researchContent = {
  overview: {
    title: { fr: "Pourquoi ce sujet compte", ar: "لماذا تكتسي هذه القضية أهمية؟" },
    context: {
      fr: "Les violences fondées sur le genre peuvent causer des préjudices physiques, psychologiques, sexuels, économiques ou sociaux. Elles peuvent survenir dans la famille, l’espace public, les études, le travail ou l’environnement numérique.",
      ar: "قد يسبب العنف القائم على النوع الاجتماعي أذى جسديًا أو نفسيًا أو جنسيًا أو اقتصاديًا أو اجتماعيًا. وقد يقع داخل الأسرة أو في الفضاء العام أو الدراسة أو العمل أو البيئة الرقمية.",
    },
    importance: {
      fr: "Au Maroc comme ailleurs, prévenir les violences et faciliter l’accès à la protection demande une mobilisation des institutions et de la société. Leurs effets peuvent dépasser la personne concernée et toucher la famille et la vie sociale.",
      ar: "في المغرب كما في غيره، تتطلب الوقاية وتيسير الوصول إلى الحماية تعبئة المؤسسات والمجتمع. وقد تتجاوز آثار العنف الشخص المعني لتطال الأسرة والحياة الاجتماعية.",
    },
    question: {
      fr: "Dans quelle mesure les mécanismes juridiques, institutionnels et sociaux peuvent-ils prévenir les violences, protéger les personnes concernées et soutenir leur autonomie ?",
      ar: "إلى أي حد يمكن للآليات القانونية والمؤسساتية والاجتماعية أن تساهم في الوقاية من العنف والحماية ومواكبة النساء والفتيات وتعزيز استقلاليتهن؟",
    },
    objectives: [
      { fr: "Comprendre les formes de violence.", ar: "فهم أشكال العنف." },
      { fr: "Repérer des facteurs et des conséquences possibles.", ar: "التعرف على بعض العوامل والآثار المحتملة." },
      { fr: "Présenter les cadres juridiques et institutionnels.", ar: "عرض الأطر القانونية والمؤسساتية." },
      { fr: "Identifier les dispositifs d’information, de protection et d’accompagnement.", ar: "التعرف على آليات الإعلام والحماية والمواكبة." },
      { fr: "Décrire le rôle des professionnels du travail social.", ar: "إبراز دور مهنيي العمل الاجتماعي." },
      { fr: "Proposer des pistes de prévention et d’autonomisation.", ar: "اقتراح مسارات للوقاية وتعزيز الاستقلالية." },
    ],
  },
  characteristics: [
    { fr: "Peut s’inscrire dans un rapport de pouvoir ou de contrôle.", ar: "قد ترتبط بعلاقة قوة أو سيطرة." },
    { fr: "Peut porter atteinte à la dignité, à la liberté et à la sécurité.", ar: "قد تمس الكرامة والحرية والأمان." },
    { fr: "Peut être favorisée par des inégalités entre les femmes et les hommes.", ar: "قد تتفاقم بفعل أوجه عدم المساواة بين النساء والرجال." },
    { fr: "Peut être ponctuelle ou répétée et avoir des effets personnels, familiaux et sociaux.", ar: "قد تقع مرة واحدة أو تتكرر، وتؤثر في الحياة الشخصية والأسرية والاجتماعية." },
  ],
  factors: [
    { title: { fr: "Facteurs sociaux", ar: "عوامل اجتماعية" }, detail: { fr: "Inégalités entre les sexes, discriminations et rapports de pouvoir déséquilibrés.", ar: "عدم المساواة والتمييز واختلال علاقات القوة." } },
    { title: { fr: "Facteurs culturels", ar: "عوامل ثقافية" }, detail: { fr: "Stéréotypes sexistes, normes discriminatoires et banalisation des violences.", ar: "صور نمطية وتمييز وتطبيع بعض أشكال العنف." } },
    { title: { fr: "Facteurs économiques", ar: "عوامل اقتصادية" }, detail: { fr: "Précarité, dépendance financière, chômage ou obstacles à l’emploi.", ar: "الهشاشة والتبعية المالية والبطالة وصعوبة الولوج إلى العمل." } },
    { title: { fr: "Facteurs éducatifs", ar: "عوامل تربوية" }, detail: { fr: "Manque d’information sur les droits, l’égalité et les relations respectueuses.", ar: "نقص الوعي بالحقوق والمساواة والعلاقات القائمة على الاحترام." } },
  ],
  humanRights: [
    { fr: "Vie et sécurité", ar: "الحق في الحياة والأمان" },
    { fr: "Dignité et intégrité", ar: "الحق في الكرامة والسلامة" },
    { fr: "Égalité et liberté", ar: "الحق في المساواة والحرية" },
    { fr: "Santé et accès aux soins", ar: "الحق في الصحة والعلاج" },
  ],
  contexts: [
    { title: { fr: "Famille", ar: "الأسرة" }, detail: { fr: "Violences par un conjoint ou un membre de la famille, contrôle, contraintes ou mariage forcé.", ar: "عنف من الزوج أو أحد أفراد الأسرة، أو سيطرة وقيود أو زواج بالإكراه." } },
    { title: { fr: "Espace public", ar: "الفضاء العام" }, detail: { fr: "Harcèlement dans la rue ou les transports, agressions, intimidations ou discriminations.", ar: "تحرش في الشارع أو النقل، أو اعتداءات وتهديدات وتمييز." } },
    { title: { fr: "Études et travail", ar: "الدراسة والعمل" }, detail: { fr: "Harcèlement moral, discrimination liée au genre, inégalités de traitement ou abus.", ar: "تحرش معنوي أو تمييز على أساس النوع أو تفاوت في المعاملة أو إساءة." } },
    { title: { fr: "Environnement numérique", ar: "البيئة الرقمية" }, detail: { fr: "Harcèlement, menaces, usurpation d’identité, surveillance ou diffusion non consentie de contenus privés.", ar: "تحرش وتهديد وانتحال للهوية ومراقبة أو نشر محتوى خاص دون موافقة." } },
  ],
  vulnerableGroups: [
    { fr: "Femmes en situation de handicap, confrontées parfois à des obstacles d’accès ou à une dépendance accrue.", ar: "النساء في وضعية إعاقة، وقد يواجهن عوائق إضافية في الوصول أو تبعية أكبر." },
    { fr: "Femmes en situation de précarité, dont les contraintes financières peuvent limiter les possibilités de protection.", ar: "النساء في وضعية هشاشة، إذ قد تحد الصعوبات المالية من إمكانات طلب الحماية." },
    { fr: "Femmes vivant en milieu rural, pour qui l’éloignement géographique peut compliquer l’accès aux structures.", ar: "النساء في الوسط القروي، حيث قد يصعّب البعد الجغرافي الوصول إلى المؤسسات." },
    { fr: "Femmes migrantes, susceptibles de rencontrer des obstacles linguistiques, administratifs ou sociaux.", ar: "النساء المهاجرات، وقد يواجهن عوائق لغوية أو إدارية أو اجتماعية." },
    { fr: "Jeunes filles et femmes âgées, selon leur âge, leur environnement ou une situation de dépendance.", ar: "الفتيات والنساء المسنات، بحسب السن والبيئة وظروف التبعية." },
  ],
  consequences: {
    psychological: {
      title: { fr: "Psychologiques et émotionnelles", ar: "نفسية وعاطفية" },
      items: [
        { fr: "Peur, insécurité et anxiété.", ar: "الخوف وانعدام الأمان والقلق." },
        { fr: "Perte de confiance en soi, tristesse ou isolement.", ar: "تراجع الثقة بالنفس أو الحزن أو العزلة." },
        { fr: "Difficultés émotionnelles pouvant persister après les faits.", ar: "صعوبات نفسية قد تستمر بعد وقوع العنف." },
      ],
    },
    social: {
      title: { fr: "Sociales", ar: "اجتماعية" },
      items: [
        { fr: "Isolement familial ou social et difficultés relationnelles.", ar: "العزلة الأسرية أو الاجتماعية وصعوبات في العلاقات." },
        { fr: "Perturbation de la vie familiale et de la participation sociale.", ar: "اضطراب الحياة الأسرية والمشاركة الاجتماعية." },
      ],
    },
    economic: {
      title: { fr: "Économiques", ar: "اقتصادية" },
      items: [
        { fr: "Perte d’emploi ou de revenus, dépendance financière.", ar: "فقدان العمل أو الدخل والتبعية المالية." },
        { fr: "Difficultés à poursuivre une activité ou à gagner en autonomie.", ar: "صعوبة مواصلة النشاط أو تحقيق الاستقلال الاقتصادي." },
      ],
    },
    health: {
      title: { fr: "Santé", ar: "صحية" },
      items: [
        { fr: "Blessures et effets sur la santé physique.", ar: "إصابات وآثار على الصحة الجسدية." },
        { fr: "Troubles du sommeil, santé sexuelle ou reproductive affectée.", ar: "اضطرابات النوم أو تأثر الصحة الجنسية والإنجابية." },
        { fr: "Répercussions psychologiques et dégradation possible de la santé générale.", ar: "آثار نفسية واحتمال تدهور الصحة العامة." },
      ],
    },
    familyNote: {
      fr: "Les enfants et les autres membres de la famille peuvent aussi être affectés lorsqu’ils sont exposés à un environnement marqué par la violence.",
      ar: "قد يتأثر الأطفال وأفراد الأسرة أيضًا عند تعرضهم لبيئة يسودها العنف.",
    },
  },
  reportingBarriers: [
    { fr: "Peur de représailles ou de nouvelles menaces.", ar: "الخوف من الانتقام أو التهديدات الجديدة." },
    { fr: "Dépendance économique et crainte de perdre les ressources nécessaires.", ar: "التبعية الاقتصادية والخوف من فقدان موارد العيش." },
    { fr: "Pression familiale et sociale, stigmatisation ou rejet.", ar: "الضغط الأسري والاجتماعي والوصم أو الرفض." },
    { fr: "Manque d’information sur les droits et les structures disponibles.", ar: "نقص المعلومات حول الحقوق والمؤسسات المتاحة." },
    { fr: "Éloignement géographique, manque de moyens ou difficulté d’accès.", ar: "البعد الجغرافي أو قلة الإمكانات أو صعوبة الوصول." },
    { fr: "Crainte de ne pas être entendue, accompagnée ou protégée.", ar: "الخوف من عدم الاستماع أو المواكبة أو الحماية." },
    { fr: "Honte ou culpabilité injustifiée face aux violences subies.", ar: "الشعور بالخجل أو بالذنب دون مبرر تجاه العنف الذي تعرضت له." },
  ],
  legalPrinciples: [
    { title: { fr: "Prévenir", ar: "الوقاية" }, detail: { fr: "Agir pour empêcher les violences et leur répétition.", ar: "العمل على منع العنف وتكراره." } },
    { title: { fr: "Protéger", ar: "الحماية" }, detail: { fr: "Garantir la sécurité, les droits et l’accès à des dispositifs adaptés.", ar: "ضمان الأمان والحقوق والولوج إلى الآليات المناسبة." } },
    { title: { fr: "Sanctionner", ar: "المساءلة" }, detail: { fr: "Engager la responsabilité des auteurs selon les textes applicables.", ar: "ترتيب مسؤولية مرتكبي العنف وفق النصوص المعمول بها." } },
  ],
  conventions: [
    { fr: "Convention sur l’élimination de toutes les formes de discrimination à l’égard des femmes (CEDAW).", ar: "اتفاقية القضاء على جميع أشكال التمييز ضد المرأة (سيداو)." },
    { fr: "Convention relative aux droits de l’enfant.", ar: "اتفاقية حقوق الطفل." },
    { fr: "Déclaration universelle des droits de l’homme.", ar: "الإعلان العالمي لحقوق الإنسان." },
  ],
  institutions: [
    { title: { fr: "Justice et tribunaux", ar: "العدالة والمحاكم" }, detail: { fr: "Accès à la justice, examen des affaires et application de la loi.", ar: "الولوج إلى العدالة والنظر في القضايا وتطبيق القانون." } },
    { title: { fr: "Police et Gendarmerie royale", ar: "الأمن الوطني والدرك الملكي" }, detail: { fr: "Réception des plaintes et interventions dans le cadre de leurs compétences.", ar: "تلقي الشكايات والتدخل في نطاق الاختصاصات." } },
    { title: { fr: "Santé", ar: "الصحة" }, detail: { fr: "Soins et prise en charge médicale par les structures compétentes.", ar: "العلاج والتكفل الطبي لدى المؤسسات المختصة." } },
    { title: { fr: "Solidarité et services sociaux", ar: "التضامن والخدمات الاجتماعية" }, detail: { fr: "Dispositifs d’accompagnement social et d’orientation.", ar: "آليات المواكبة الاجتماعية والتوجيه." } },
    { title: { fr: "Associations spécialisées", ar: "الجمعيات المتخصصة" }, detail: { fr: "Écoute, sensibilisation et orientation selon les services proposés.", ar: "الإنصات والتوعية والتوجيه بحسب الخدمات التي تقدمها كل جمعية." } },
  ],
  cellsTasks: [
    { fr: "Accueil", ar: "الاستقبال" },
    { fr: "Écoute", ar: "الإنصات" },
    { fr: "Soutien", ar: "الدعم" },
    { fr: "Orientation", ar: "التوجيه" },
    { fr: "Accompagnement", ar: "المواكبة" },
  ],
  professionalRoles: [
    { title: { fr: "Travailleur social", ar: "الأخصائي الاجتماعي" }, detail: { fr: "Connaître les dispositifs, informer sur les droits, évaluer les besoins, écouter sans jugement et orienter vers les structures compétentes.", ar: "معرفة الآليات، والإخبار بالحقوق، وتقييم الاحتياجات، والإنصات دون أحكام، والتوجيه نحو المؤسسات المختصة." } },
    { title: { fr: "Éducateur spécialisé", ar: "المربي المتخصص" }, detail: { fr: "Contribuer au repérage des situations de maltraitance, à la protection des enfants et à la prévention des comportements violents.", ar: "المساهمة في رصد حالات سوء المعاملة وحماية الأطفال والوقاية من السلوكيات العنيفة." } },
  ],
  preventionPillars: [
    { title: { fr: "Prévenir", ar: "الوقاية" }, detail: { fr: "Éviter l’apparition ou la répétition des comportements violents.", ar: "منع ظهور السلوكيات العنيفة أو تكرارها." } },
    { title: { fr: "Sensibiliser", ar: "التوعية" }, detail: { fr: "Informer et contribuer à faire évoluer les représentations et les pratiques.", ar: "نشر المعرفة والمساهمة في تغيير التصورات والممارسات." } },
    { title: { fr: "Accompagner", ar: "المواكبة" }, detail: { fr: "Soutenir la personne dans ses démarches et son parcours, en respectant ses droits et son autonomie.", ar: "دعم الشخص في مساره وخطواته مع احترام حقوقه واستقلاليته." } },
  ],
  preventionSettings: {
    fr: "Ces actions peuvent être menées dans les écoles, les universités, les associations et les structures de protection sociale.",
    ar: "يمكن تنفيذ هذه المبادرات في المدارس والجامعات والجمعيات ومؤسسات الحماية الاجتماعية.",
  },
  awarenessActions: [
    { fr: "Journées de sensibilisation et campagnes d’affichage ou numériques.", ar: "أيام تحسيسية وحملات عبر الملصقات والوسائط الرقمية." },
    { fr: "Conférences, tables rondes et ateliers sur les droits humains.", ar: "ندوات وموائد مستديرة وورشات حول حقوق الإنسان." },
    { fr: "Éducation au respect et sensibilisation des parents à une éducation sans violence.", ar: "التربية على الاحترام وتوعية الآباء بتربية خالية من العنف." },
  ],
  inasWorkshop: {
    title: { fr: "Exemple proposé à l’INAS", ar: "مثال مقترح بالمعهد الوطني للعمل الاجتماعي" },
    note: { fr: "Une journée de sensibilisation à la violence psychologique. Cette proposition n’annonce pas un événement programmé.", ar: "يوم تحسيسي حول العنف النفسي. هذا مقترح للتوعية وليس إعلانًا عن موعد مبرمج." },
    parts: [
      { fr: "Conférence sur les formes et les conséquences de la violence psychologique.", ar: "محاضرة حول أشكال العنف النفسي وآثاره." },
      { fr: "Atelier participatif autour des comportements violents.", ar: "ورشة تشاركية حول السلوكيات العنيفة." },
      { fr: "Présentation des structures d’écoute et d’accompagnement.", ar: "عرض المؤسسات المعنية بالإنصات والمواكبة." },
      { fr: "Distribution de supports de sensibilisation.", ar: "توزيع مواد تحسيسية." },
    ],
  },
  socialWorkTasks: [
    { fr: "Créer une relation de confiance et écouter sans jugement.", ar: "بناء علاقة ثقة والإنصات دون أحكام." },
    { fr: "Identifier les besoins prioritaires, les ressources et les capacités de la personne.", ar: "تحديد الاحتياجات ذات الأولوية والموارد والقدرات." },
    { fr: "Élaborer avec elle un projet d’accompagnement individualisé.", ar: "إعداد مشروع مواكبة فردي بتعاون معها." },
    { fr: "Mobiliser les ressources institutionnelles et associatives adaptées.", ar: "تعبئة الموارد المؤسساتية والجمعوية المناسبة." },
    { fr: "Soutenir l’autonomie et l’insertion sociale.", ar: "دعم الاستقلالية والاندماج الاجتماعي." },
  ],
  recommendations: [
    { title: { fr: "Mieux appliquer les lois", ar: "تعزيز تطبيق القوانين" }, items: [
      { fr: "Améliorer l’accès à l’information juridique.", ar: "تحسين الولوج إلى المعلومات القانونية." },
      { fr: "Faciliter l’accès aux mécanismes de protection et l’application effective des mesures.", ar: "تيسير الوصول إلى آليات الحماية والتطبيق الفعلي للتدابير." },
      { fr: "Rendre les services plus accessibles aux personnes en situation de vulnérabilité.", ar: "تحسين ولوج الأشخاص في وضعية هشاشة إلى الخدمات." },
    ] },
    { title: { fr: "Développer l’accompagnement", ar: "تطوير المواكبة" }, items: [
      { fr: "Renforcer les centres d’écoute et les structures d’accueil.", ar: "تعزيز مراكز الإنصات ومؤسسات الاستقبال." },
      { fr: "Améliorer l’accompagnement psychologique et social.", ar: "تحسين المواكبة النفسية والاجتماعية." },
      { fr: "Développer des services de proximité, notamment en milieu rural.", ar: "تطوير الخدمات القريبة، خاصة في الوسط القروي." },
    ] },
    { title: { fr: "Former les professionnels", ar: "تكوين المهنيين" }, items: [
      { fr: "Formation continue au repérage, à l’écoute, à l’évaluation sociale et à la protection.", ar: "تكوين مستمر في الرصد والإنصات والتقييم الاجتماعي والحماية." },
      { fr: "Renforcer l’orientation et la coordination entre professions.", ar: "تعزيز التوجيه والتنسيق بين المهنيين." },
    ] },
    { title: { fr: "Prévenir dans les lieux éducatifs", ar: "الوقاية في المؤسسات التعليمية" }, items: [
      { fr: "Programmes d’éducation aux droits humains et dispositifs d’écoute.", ar: "برامج للتربية على حقوق الإنسان وآليات للإنصات." },
      { fr: "Ateliers de gestion des conflits et actions contre le harcèlement et la discrimination.", ar: "ورشات لتدبير النزاعات ومبادرات لمناهضة التحرش والتمييز." },
    ] },
  ],
  professionalAnalysis: {
    fr: "Le travail social gagne à passer d’une réponse seulement réactive à une approche globale, préventive et participative. Les professionnels contribuent à concevoir, mettre en œuvre et évaluer les programmes et à coordonner les institutions, associations et services de proximité.",
    ar: "يتطلب تطوير العمل الاجتماعي الانتقال من الاستجابة بعد وقوع العنف فقط إلى مقاربة شاملة ووقائية وتشاركية. ويساهم المهنيون في تصميم البرامج وتنفيذها وتقييمها، وفي التنسيق بين المؤسسات والجمعيات والخدمات المحلية.",
  },
  futurePerspectives: [
    { fr: "Développer les outils numériques d’information, de signalement et d’orientation.", ar: "تطوير الأدوات الرقمية للإعلام والتبليغ والتوجيه." },
    { fr: "Renforcer les partenariats entre institutions publiques et associations.", ar: "تعزيز الشراكات بين المؤسسات العمومية والجمعيات." },
    { fr: "Soutenir la formation continue et la recherche sur les causes et les conséquences.", ar: "دعم التكوين المستمر والبحث في الأسباب والآثار." },
    { fr: "Évaluer les programmes et encourager la participation des jeunes et de la société civile.", ar: "تقييم البرامج وتشجيع مشاركة الشباب والمجتمع المدني." },
  ],
  researchMethods: [
    { title: { fr: "Recherche documentaire", ar: "البحث الوثائقي" }, detail: { fr: "Rapports de l’OMS et d’ONU Femmes, études universitaires et documents des institutions marocaines.", ar: "تقارير منظمة الصحة العالمية وهيئة الأمم المتحدة للمرأة، ودراسات جامعية ووثائق المؤسسات المغربية." } },
    { title: { fr: "Analyse statistique", ar: "تحليل المعطيات الإحصائية" }, detail: { fr: "Lecture des données du HCP sur la prévalence, les formes et les contextes, en précisant la population et l’année.", ar: "قراءة معطيات المندوبية السامية للتخطيط حول الانتشار والأشكال والسياقات مع تحديد الفئة والسنة." } },
    { title: { fr: "Analyse juridique", ar: "تحليل النصوص القانونية" }, detail: { fr: "Consultation de la loi 103.13, de la Constitution, de la CEDAW et de la Déclaration universelle des droits de l’homme.", ar: "الرجوع إلى القانون 103.13 والدستور واتفاقية سيداو والإعلان العالمي لحقوق الإنسان." } },
    { title: { fr: "Recherche institutionnelle", ar: "البحث المؤسساتي" }, detail: { fr: "Repérage des services du ministère chargé de la Solidarité, de l’Entraide nationale, des structures de santé, des associations et centres d’écoute.", ar: "التعرف على خدمات الوزارة المكلفة بالتضامن والتعاون الوطني والمؤسسات الصحية والجمعيات ومراكز الإنصات." } },
    { title: { fr: "Vérification", ar: "التحقق" }, detail: { fr: "Comparer les informations et privilégier les textes, sites et publications officiels ou scientifiques.", ar: "مقارنة المعلومات واعتماد النصوص والمواقع والمنشورات الرسمية أو العلمية." } },
  ],
  statistic: {
    title: { fr: "Un repère issu des enquêtes du HCP", ar: "مؤشر من بحوث المندوبية السامية للتخطيط" },
    label: { fr: "Femmes âgées de 18 à 64 ans ayant subi au moins une forme de violence, tous contextes confondus", ar: "نساء تتراوح أعمارهن بين 18 و64 سنة تعرضن لشكل واحد على الأقل من العنف في مختلف السياقات" },
    note: { fr: "Comparaison des enquêtes nationales de 2009 et 2019. Ce résultat historique décrit ces enquêtes ; il ne constitue pas une estimation actuelle.", ar: "مقارنة بين البحثين الوطنيين لسنتي 2009 و2019. تعكس هذه النتيجة البحثين المذكورين ولا تمثل تقديرًا راهنًا." },
    values: [
      { year: "2009", value: "62,8 %", width: "100%" },
      { year: "2019", value: "56,5 %", width: "90%" },
    ],
  },
} as const;

export const reportingLinks = {
  title: {
    fr: "Plateforme en ligne de signalement du Ministère public",
    ar: "منصة النيابة العامة لتلقي شكايات العنف ضد النساء",
  },
  detail: {
    fr: "Le ministère chargé de la Solidarité présente cette plateforme parmi ses points de contact. Consultez sa page officielle pour accéder au service et vérifier ses modalités.",
    ar: "تدرج الوزارة المكلفة بالتضامن هذه المنصة ضمن نقاط الاتصال. راجعي الصفحة الرسمية للوزارة للوصول إلى الخدمة والتحقق من كيفياتها.",
  },
  url: "https://social.gov.ma/services-destines-aux-femmes/",
} as const;

