// Contenu enrichi des pages de prestation (SEO + fond) fourni par ENCACI.
// Clé = identifiant de la prestation dans site-data.ts.

export type SubServiceEnrichment = {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  audienceTitle: string;
  audience: string;
  scope: { title: string; detail: string }[];
  glossaryTitle?: string;
  glossary?: string[];
  benefitsTitle: string;
  benefits: string[];
  faq: { q: string; a: string }[];
  cta: string;
  schemaName: string;
  schemaType: string;
  schemaDescription: string;
};

export const subServiceContent: Record<string, SubServiceEnrichment> = {
  'demarches-administratives': {
    seoTitle: 'Titre foncier, ACD et raccordements à Abidjan | ENCACI',
    metaDescription: 'ENCACI vous accompagne dans vos démarches administratives à Abidjan, Côte d’Ivoire : titre foncier, ACD, dossiers de projet et demandes de raccordement.',
    h1: 'Démarches administratives à Abidjan : titre foncier, ACD et raccordements',
    tagline: 'Des dossiers bien montés pour avancer sans blocage.',
    intro: 'Chez ENCACI, l’accompagnement administratif à Abidjan porte sur la constitution des dossiers liés à votre projet et à ses raccordements : démarches foncières (titre foncier, ACD) et demandes de raccordement aux réseaux. Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.',
    audienceTitle: 'Un accompagnement administratif pour tous vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec le levé topographique, le permis de construire, la maîtrise d’œuvre et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Identification des pièces nécessaires selon le projet', detail: 'Liste des documents à réunir selon votre terrain et votre situation.' },
      { title: 'Préparation des démarches foncières et administratives', detail: 'Constitution des dossiers liés au titre foncier, à l’ACD et au projet de construction.' },
      { title: 'Suivi des demandes de raccordement aux réseaux', detail: 'Demandes d’accès à l’électricité et à l’eau, suivies jusqu’à leur traitement.' },
    ],
    benefitsTitle: 'Pourquoi se faire accompagner dans ses démarches administratives ?',
    benefits: [
      'Savoir quelles pièces fournir avant de commencer',
      'Limiter les allers-retours et les dossiers incomplets',
      'Sécuriser votre projet sur le plan foncier avant de construire',
      'Anticiper les raccordements pour que le bâtiment soit utilisable dès la fin des travaux',
    ],
    faq: [
      { q: 'Qu’est-ce qu’un ACD ?', a: 'L’ACD (arrêté de concession définitive) est un document foncier délivré par l’administration, qui atteste de la concession d’un terrain. Il est souvent une étape vers le titre foncier.' },
      { q: 'Quelle est la différence entre ACD et titre foncier ?', a: 'Ce sont deux documents fonciers distincts, liés à des étapes différentes de la sécurisation d’un terrain. Contactez-nous pour identifier les pièces adaptées à votre situation.' },
      { q: 'Pourquoi prévoir les raccordements dès l’étude du projet ?', a: 'Les demandes d’accès à l’électricité et à l’eau demandent des pièces et un suivi. Les anticiper évite qu’un bâtiment terminé reste sans réseaux.' },
      { q: 'Peut-on combiner ces démarches avec les autres prestations ?', a: 'Oui. Elles se combinent avec le levé topographique, le permis de construire et la maîtrise d’œuvre, jusqu’à la construction clé en main.' },
    ],
    cta: 'Lancez vos démarches à Abidjan : décrivez-nous votre terrain et votre projet, nous identifions les pièces à réunir.',
    schemaName: 'Démarches administratives : titre foncier, ACD, raccordements',
    schemaType: 'Accompagnement administratif et foncier de projet de construction',
    schemaDescription: 'Identification des pièces, préparation des démarches foncières (titre foncier, ACD) et suivi des demandes de raccordement aux réseaux à Abidjan.',
  },
  'conception-architecturale': {
    seoTitle: 'Conception architecturale à Abidjan : plans 2D et 3D | ENCACI',
    metaDescription: 'ENCACI conçoit vos plans 2D et 3D à Abidjan, Côte d’Ivoire : esquisse, avant-projet, exécution et optimisation des espaces par nos architectes.',
    h1: 'Conception architecturale à Abidjan : plans 2D et 3D',
    tagline: 'Des plans clairs avant de construire.',
    intro: 'Chez ENCACI, la conception architecturale à Abidjan commence par l’analyse de vos besoins, de la configuration du terrain et des usages attendus. Nos architectes réalisent des plans 2D et 3D qui permettent de visualiser les circulations, les volumes et l’implantation du bâtiment avant de préciser les choix constructifs.',
    audienceTitle: 'Un accompagnement pour tous vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial, bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Analyse du programme et des contraintes du site', detail: 'Besoins, usages, topographie du terrain, réglementation locale.' },
      { title: 'Plans d’esquisse, d’avant-projet et d’exécution', detail: 'De la première idée aux plans détaillés utilisables sur le chantier.' },
      { title: 'Modélisation 3D et optimisation fonctionnelle des espaces', detail: 'Visualisation réaliste, circulations fluides, surfaces bien exploitées.' },
    ],
    benefitsTitle: 'Pourquoi faire appel à un bureau d’études d’architecture ?',
    benefits: [
      'Visualiser votre bâtiment en 3D avant le début des travaux',
      'Éviter les modifications coûteuses en cours de chantier',
      'Optimiser les surfaces, la lumière naturelle et la ventilation, importantes sous le climat d’Abidjan',
      'Chiffrer plus précisément votre budget de construction',
    ],
    faq: [
      { q: 'Quelle est la différence entre plan d’esquisse, d’avant-projet et d’exécution ?', a: 'L’esquisse pose l’idée générale et l’implantation. L’avant-projet précise les volumes, les surfaces et les choix techniques. Les plans d’exécution donnent tous les détails nécessaires aux entreprises pour construire.' },
      { q: 'Pourquoi demander une modélisation 3D ?', a: 'Elle permet de voir les volumes, les façades et les espaces intérieurs avant la construction, et d’ajuster le projet sans surcoût.' },
      { q: 'Intervenez-vous partout en Côte d’Ivoire ?', a: 'Nous intervenons à Abidjan et dans les autres villes du pays. Contactez-nous pour étudier votre projet.' },
      { q: 'Peut-on combiner la conception avec la construction ?', a: 'Oui. Cette prestation peut être associée à nos autres services, jusqu’à la construction clé en main.' },
    ],
    cta: 'Demandez votre étude personnalisée à Abidjan : décrivez-nous votre terrain et votre projet, nos architectes vous répondent.',
    schemaName: 'Conception architecturale : plans 2D et 3D',
    schemaType: 'Conception architecturale',
    schemaDescription: 'Plans 2D et 3D, esquisse, avant-projet, exécution et optimisation des espaces à Abidjan et en Côte d’Ivoire.',
  },

  'etude-structure-beton-arme': {
    seoTitle: 'Étude de structure béton armé à Abidjan | Ingénieurs ENCACI',
    metaDescription: 'ENCACI réalise votre étude de structure béton armé à Abidjan, Côte d’Ivoire : notes de calcul, fondations, plans de coffrage et de ferraillage pour le chantier.',
    h1: 'Étude de structure béton armé à Abidjan',
    tagline: 'Des éléments porteurs dimensionnés avec rigueur.',
    intro: 'Chez ENCACI, l’étude de structure à Abidjan traduit votre projet architectural en éléments porteurs dimensionnés. Nos ingénieurs structure prennent en compte les charges et les caractéristiques de l’ouvrage pour préparer des plans de coffrage et de ferraillage prêts pour l’exécution.',
    audienceTitle: 'Un bureau d’études structure pour tous vos ouvrages en Côte d’Ivoire',
    audience: 'Villa, immeuble R+, entrepôt, bâtiment commercial ou public : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec les autres travaux nécessaires à votre ouvrage, de la conception architecturale jusqu’à la construction clé en main.',
    scope: [
      { title: 'Descente de charges et notes de calcul', detail: 'Charges permanentes et d’exploitation, justification du dimensionnement de chaque élément.' },
      { title: 'Dimensionnement des fondations et éléments porteurs', detail: 'Semelles, poteaux, poutres, dalles et voiles, adaptés au sol et à l’ouvrage.' },
      { title: 'Plans de coffrage et de ferraillage exploitables sur chantier', detail: 'Documents précis, lisibles par les équipes d’exécution.' },
    ],
    benefitsTitle: 'Pourquoi confier votre étude de structure à un bureau d’études ?',
    benefits: [
      'Garantir la stabilité et la durabilité de votre bâtiment',
      'Optimiser les quantités de béton et d’acier, donc votre budget',
      'Éviter les erreurs d’exécution grâce à des plans de ferraillage clairs',
      'Disposer d’un dossier technique complet pour les entreprises et les démarches administratives',
    ],
    faq: [
      { q: 'À quoi sert une descente de charges ?', a: 'Elle calcule le trajet des charges du bâtiment, de la toiture jusqu’aux fondations, pour dimensionner correctement chaque élément porteur.' },
      { q: 'Quelle est la différence entre plan de coffrage et plan de ferraillage ?', a: 'Le plan de coffrage définit les dimensions et formes des éléments en béton. Le plan de ferraillage indique les armatures en acier à placer à l’intérieur.' },
      { q: 'Une étude de structure est-elle nécessaire pour une maison individuelle ?', a: 'Oui, elle sécurise l’ouvrage et évite le surdimensionnement comme le sous-dimensionnement. Contactez-nous pour étudier votre cas.' },
      { q: 'Peut-on combiner l’étude de structure avec la conception architecturale ?', a: 'Oui. Les deux prestations se complètent et peuvent être associées à nos autres services, jusqu’à la construction clé en main.' },
    ],
    cta: 'Demandez votre étude de structure à Abidjan : envoyez-nous vos plans, nos ingénieurs vous répondent.',
    schemaName: 'Étude de structure béton armé',
    schemaType: 'Étude de structure',
    schemaDescription: 'Descente de charges, notes de calcul, dimensionnement des fondations, plans de coffrage et de ferraillage à Abidjan et en Côte d’Ivoire.',
  },

  'permis-de-construire': {
    seoTitle: 'Permis de construire à Abidjan : dépôt et suivi | ENCACI',
    metaDescription: 'ENCACI monte et suit votre dossier de permis de construire à Abidjan, Côte d’Ivoire : conformité, pièces graphiques et administratives, dépôt et suivi.',
    h1: 'Obtention du permis de construire à Abidjan',
    tagline: 'Un dossier complet pour éviter les retards.',
    intro: 'Chez ENCACI, l’obtention du permis de construire à Abidjan repose sur la constitution et le suivi de votre dossier auprès des administrations compétentes. Le dossier rassemble les documents graphiques et administratifs nécessaires à l’instruction du projet, préparés selon les caractéristiques du terrain et les règles applicables à l’emplacement du bâtiment.',
    audienceTitle: 'Un accompagnement administratif pour vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec la conception architecturale, l’étude de structure et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Vérification de la conformité du projet', detail: 'Contrôle du projet au regard des règles d’urbanisme applicables à votre terrain.' },
      { title: 'Préparation des pièces graphiques et administratives', detail: 'Plans, formulaires et justificatifs réunis dans un dossier cohérent.' },
      { title: 'Dépôt et suivi du dossier jusqu’à son instruction', detail: 'Dépôt auprès des services compétents et relance jusqu’à l’instruction.' },
    ],
    benefitsTitle: 'Pourquoi se faire accompagner pour son permis de construire ?',
    benefits: [
      'Éviter les refus et les demandes de pièces complémentaires',
      'Gagner du temps grâce à un dossier complet dès le premier dépôt',
      'S’assurer que le projet respecte les règles d’urbanisme de la zone',
      'Démarrer le chantier sereinement, avec un projet conforme',
    ],
    faq: [
      { q: 'Quels documents composent un dossier de permis de construire ?', a: 'Il réunit des pièces graphiques (plans, façades, coupes, plan de situation) et des pièces administratives (formulaires, justificatifs du terrain). Contactez-nous pour connaître la liste adaptée à votre projet.' },
      { q: 'Pourquoi vérifier la conformité avant le dépôt ?', a: 'Un projet non conforme au règlement applicable à votre terrain risque un refus ou des demandes de modification. La vérification en amont évite ces pertes de temps.' },
      { q: 'Assurez-vous le suivi après le dépôt ?', a: 'Oui, nous suivons le dossier auprès des administrations jusqu’à son instruction.' },
      { q: 'Peut-on combiner le permis avec la conception et l’étude de structure ?', a: 'Oui. Ces prestations se complètent et peuvent être associées, jusqu’à la construction clé en main.' },
    ],
    cta: 'Lancez votre demande de permis à Abidjan : présentez-nous votre terrain et votre projet, nous préparons votre dossier.',
    schemaName: 'Obtention du permis de construire',
    schemaType: 'Montage et suivi de dossier de permis de construire',
    schemaDescription: 'Vérification de conformité, préparation des pièces graphiques et administratives, dépôt et suivi du dossier de permis de construire à Abidjan.',
  },

  'leve-topographique-et-bornage': {
    seoTitle: 'Levé topographique et bornage à Abidjan | Géomètre ENCACI',
    metaDescription: 'ENCACI réalise votre levé topographique et bornage à Abidjan, Côte d’Ivoire : relevé des niveaux, limites de parcelle et plan topographique pour l’implantation.',
    h1: 'Levé topographique et bornage à Abidjan',
    tagline: 'Connaître précisément votre terrain avant de construire.',
    intro: 'Chez ENCACI, le levé topographique à Abidjan consiste à relever le terrain et à repérer les limites de la parcelle pour préparer l’implantation. Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.',
    audienceTitle: 'Un accompagnement terrain pour tous vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, lotissement, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec la conception architecturale, l’étude de structure, le permis de construire et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Relevé des niveaux et caractéristiques du terrain', detail: 'Altimétrie, pentes, éléments existants sur la parcelle.' },
      { title: 'Repérage des limites et points de référence', detail: 'Matérialisation des limites de la parcelle et des repères utiles au chantier.' },
      { title: 'Plan topographique utile aux études et à l’implantation', detail: 'Document exploitable par les architectes, ingénieurs et entreprises.' },
    ],
    benefitsTitle: 'Pourquoi faire réaliser un levé topographique et un bornage ?',
    benefits: [
      'Connaître les limites exactes de votre parcelle et prévenir les litiges de voisinage',
      'Adapter la conception au relief réel du terrain',
      'Préparer une implantation précise du bâtiment',
      'Fournir aux études (architecture, structure, terrassement) des données fiables',
    ],
    faq: [
      { q: 'Qu’est-ce qu’un levé topographique ?', a: 'C’est le relevé des niveaux, des formes et des éléments d’un terrain, restitué sous forme de plan topographique.' },
      { q: 'À quoi sert le bornage d’une parcelle ?', a: 'Il repère et matérialise les limites de la parcelle. Il sécurise votre projet et aide à éviter les contestations avec les voisins.' },
      { q: 'Le levé topographique est-il utile avant la conception du projet ?', a: 'Oui. Il permet aux architectes et ingénieurs de concevoir un bâtiment adapté au terrain réel, puis de préparer l’implantation.' },
      { q: 'Peut-on combiner le levé topographique avec les autres études ?', a: 'Oui. Cette prestation se combine avec la conception, l’étude de structure et le permis de construire, jusqu’à la construction clé en main.' },
    ],
    cta: 'Demandez votre levé topographique à Abidjan : indiquez-nous la localisation de votre terrain, nous étudions votre besoin.',
    schemaName: 'Levé topographique et bornage',
    schemaType: 'Levé topographique et bornage de parcelle',
    schemaDescription: 'Relevé des niveaux, repérage des limites de la parcelle et plan topographique pour l’implantation à Abidjan et en Côte d’Ivoire.',
  },

  'plans-techniques': {
    seoTitle: 'Plans électricité, plomberie et CVC à Abidjan | Bureau ENCACI',
    metaDescription: 'ENCACI prépare vos plans techniques à Abidjan, Côte d’Ivoire : électricité, plomberie, ventilation et climatisation, coordonnés avec l’architecture.',
    h1: 'Plans techniques électricité, plomberie et CVC à Abidjan',
    tagline: 'Des réseaux pensés avant le début des travaux.',
    intro: 'Chez ENCACI, la préparation des plans techniques à Abidjan porte sur les réseaux et les équipements de votre bâtiment : électricité, plomberie et CVC (chauffage, ventilation, climatisation). Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.',
    audienceTitle: 'Un accompagnement technique pour tous vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec la conception architecturale, l’étude de structure, le permis de construire et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Implantation des circuits électriques et des points d’eau', detail: 'Emplacement des prises, éclairages, tableaux et arrivées d’eau.' },
      { title: 'Étude des réseaux de plomberie et de ventilation', detail: 'Alimentation, évacuation et circulation de l’air adaptées à l’ouvrage.' },
      { title: 'Coordination des plans techniques avec l’architecture', detail: 'Réseaux et équipements intégrés au projet sans conflit avec la structure ni les volumes.' },
    ],
    benefitsTitle: 'Pourquoi faire préparer ses plans techniques en amont ?',
    benefits: [
      'Éviter les percements et reprises coûteuses en cours de chantier',
      'Faciliter le travail des électriciens, plombiers et frigoristes avec des plans précis',
      'Anticiper le confort thermique, essentiel sous le climat d’Abidjan',
      'Mieux chiffrer les travaux techniques avant de commencer',
    ],
    faq: [
      { q: 'Que signifie CVC ?', a: 'CVC désigne le chauffage, la ventilation et la climatisation. En Côte d’Ivoire, l’étude porte surtout sur la ventilation et la climatisation des espaces.' },
      { q: 'Pourquoi faire des plans d’électricité et de plomberie avant les travaux ?', a: 'Ils définissent l’emplacement des circuits, des points d’eau et des équipements, ce qui évite les modifications et les surcoûts pendant le chantier.' },
      { q: 'Que veut dire coordonner les plans techniques avec l’architecture ?', a: 'Cela consiste à vérifier que les réseaux s’intègrent aux plans d’architecture et de structure, sans conflit avec les éléments porteurs ni les volumes prévus.' },
      { q: 'Peut-on combiner les plans techniques avec les autres études ?', a: 'Oui. Cette prestation se combine avec la conception, l’étude de structure et le permis de construire, jusqu’à la construction clé en main.' },
    ],
    cta: 'Demandez vos plans techniques à Abidjan : envoyez-nous vos plans d’architecture, nos équipes étudient votre projet.',
    schemaName: 'Plans techniques : électricité, plomberie, CVC',
    schemaType: 'Plans techniques de bâtiment',
    schemaDescription: 'Implantation des circuits électriques et points d’eau, étude des réseaux de plomberie et de ventilation, coordination avec l’architecture à Abidjan.',
  },

  'metre-et-devis': {
    seoTitle: 'Métré et devis estimatif construction à Abidjan | ENCACI',
    metaDescription: 'ENCACI réalise votre métré et devis quantitatif et estimatif à Abidjan, Côte d’Ivoire : quantités de travaux calculées sur plans et budget de construction estimé.',
    h1: 'Métré, devis quantitatif et estimatif à Abidjan',
    tagline: 'Un budget de construction chiffré sur la base de vos plans.',
    intro: 'Chez ENCACI, le métré à Abidjan consiste à évaluer les quantités de travaux et à estimer le budget selon les plans de votre projet. Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.',
    audienceTitle: 'Un accompagnement chiffrage pour tous vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec la conception architecturale, l’étude de structure, les plans techniques et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Décomposition des ouvrages en postes de travaux', detail: 'Terrassement, fondations, maçonnerie, toiture, électricité, plomberie, finitions.' },
      { title: 'Calcul des quantités à partir des plans', detail: 'Surfaces, volumes et longueurs relevés sur les plans du projet.' },
      { title: 'Établissement d’un estimatif adapté au périmètre du projet', detail: 'Budget cohérent avec l’étendue réelle des travaux à réaliser.' },
    ],
    benefitsTitle: 'Pourquoi faire établir un métré et un devis estimatif ?',
    benefits: [
      'Connaître le budget de votre construction avant de vous engager',
      'Comparer les offres des entreprises sur une base identique',
      'Éviter les mauvaises surprises et les dépassements en cours de chantier',
      'Présenter un chiffrage sérieux à votre banque ou à vos partenaires',
    ],
    faq: [
      { q: 'Qu’est-ce qu’un métré ?', a: 'C’est le calcul des quantités de chaque ouvrage (surfaces, volumes, longueurs) à partir des plans.' },
      { q: 'Quelle est la différence entre devis quantitatif et devis estimatif ?', a: 'Le devis quantitatif liste les quantités par poste de travaux. Le devis estimatif y associe des prix pour obtenir le budget prévisionnel.' },
      { q: 'Faut-il des plans pour établir un métré ?', a: 'Oui, le métré s’appuie sur les plans du projet. Si vous n’en avez pas encore, nos équipes peuvent les réaliser (voir conception architecturale).' },
      { q: 'Peut-on combiner le métré avec les autres études ?', a: 'Oui. Cette prestation se combine avec la conception, l’étude de structure, les plans techniques et le permis de construire, jusqu’à la construction clé en main.' },
    ],
    cta: 'Demandez votre devis estimatif à Abidjan : envoyez-nous vos plans, nous chiffrons votre projet.',
    schemaName: 'Métré, devis quantitatif et estimatif',
    schemaType: 'Métré et estimation du coût de construction',
    schemaDescription: 'Décomposition en postes de travaux, calcul des quantités sur plans et estimatif du budget de construction à Abidjan.',
  },

  'maitrise-oeuvre-et-suivi': {
    seoTitle: 'Maîtrise d’œuvre et suivi de chantier à Abidjan | ENCACI',
    metaDescription: 'ENCACI assure la maîtrise d’œuvre et le suivi de chantier à Abidjan, Côte d’Ivoire : planification, coordination des intervenants et conformité aux plans.',
    h1: 'Maîtrise d’œuvre et suivi de chantier à Abidjan',
    tagline: 'Un chantier organisé et suivi jusqu’à la réception.',
    intro: 'Chez ENCACI, la maîtrise d’œuvre à Abidjan consiste à organiser et suivre les interventions jusqu’à la réception des travaux. Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.',
    audienceTitle: 'Un pilotage de chantier pour tous vos projets en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec la conception architecturale, l’étude de structure, les plans techniques, le métré et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Planification des phases et coordination des intervenants', detail: 'Calendrier des travaux, ordre d’intervention des corps de métier, échanges entre entreprises.' },
      { title: 'Suivi de l’avancement et des points techniques', detail: 'Visites de chantier, contrôle de l’avancement, traitement des questions techniques.' },
      { title: 'Vérification de la conformité des travaux aux plans', detail: 'Contrôle de l’exécution au regard des plans et des études validés.' },
    ],
    benefitsTitle: 'Pourquoi confier la maîtrise d’œuvre à un professionnel ?',
    benefits: [
      'Disposer d’un interlocuteur unique pour coordonner les entreprises',
      'Respecter le calendrier et limiter les retards',
      'Contrôler la qualité d’exécution, étape par étape',
      'Être représenté sur le chantier, même à distance (utile pour la diaspora qui construit en Côte d’Ivoire)',
    ],
    faq: [
      { q: 'Que fait un maître d’œuvre ?', a: 'Il organise le chantier, coordonne les entreprises, suit l’avancement et vérifie que les travaux respectent les plans, jusqu’à la réception.' },
      { q: 'Quelle est la différence entre maîtrise d’œuvre et maîtrise d’ouvrage ?', a: 'Le maître d’ouvrage est le propriétaire qui commande et finance le projet. Le maître d’œuvre conçoit ou pilote la réalisation pour son compte.' },
      { q: 'Que signifie la réception des travaux ?', a: 'C’est l’étape finale où le propriétaire constate que les travaux sont terminés et conformes, avec ou sans réserves.' },
      { q: 'Peut-on combiner la maîtrise d’œuvre avec les autres prestations ?', a: 'Oui. Elle se combine avec la conception, l’étude de structure, les plans techniques et le métré, jusqu’à la construction clé en main.' },
    ],
    cta: 'Confiez le suivi de votre chantier à Abidjan : décrivez-nous votre projet, nous définissons ensemble l’accompagnement adapté.',
    schemaName: 'Maîtrise d’œuvre et suivi de chantier',
    schemaType: 'Maîtrise d’œuvre de construction',
    schemaDescription: 'Planification, coordination des intervenants, suivi de l’avancement et vérification de la conformité des travaux jusqu’à la réception à Abidjan.',
  },

  'coordination-securite': {
    seoTitle: 'Coordination sécurité chantier à Abidjan | HSE ENCACI',
    metaDescription: 'ENCACI prépare et suit les mesures de santé et de sécurité de votre chantier à Abidjan, Côte d’Ivoire : analyse des risques, accès, zones de travail, prévention.',
    h1: 'Coordination sécurité sur chantier à Abidjan',
    tagline: 'Des travaux préparés pour protéger les équipes et le site.',
    intro: 'Chez ENCACI, la coordination sécurité à Abidjan consiste à préparer les mesures de santé et de sécurité adaptées à vos travaux. Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.',
    audienceTitle: 'Une prévention adaptée à tous vos chantiers en Côte d’Ivoire',
    audience: 'Villa, immeuble, local commercial ou bâtiment professionnel : nous échangeons avec vous sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans notre domaine « Études et préparation » et peut être combinée avec la maîtrise d’œuvre, l’étude de structure, les plans techniques et les autres travaux nécessaires à votre ouvrage, jusqu’à la construction clé en main.',
    scope: [
      { title: 'Identification des risques liés aux interventions', detail: 'Analyse des dangers propres à chaque phase (terrassement, travail en hauteur, levage, électricité).' },
      { title: 'Organisation des accès et des zones de travail', detail: 'Circulation des personnes et des engins, zones de stockage, délimitation du chantier.' },
      { title: 'Suivi des mesures de prévention sur le chantier', detail: 'Contrôle de l’application des consignes et des équipements de protection.' },
    ],
    benefitsTitle: 'Pourquoi prévoir une coordination sécurité ?',
    benefits: [
      'Protéger les ouvriers, les intervenants et les riverains',
      'Réduire les accidents, les arrêts de chantier et les retards qui en découlent',
      'Organiser un chantier plus propre et plus lisible',
      'Intervenir avec des entreprises qui travaillent selon les mêmes règles',
    ],
    faq: [
      { q: 'Que fait un coordinateur sécurité sur un chantier ?', a: 'Il identifie les risques, organise les accès et les zones de travail, puis veille à l’application des mesures de prévention par les entreprises présentes.' },
      { q: 'Pourquoi identifier les risques avant le début des travaux ?', a: 'Les dangers varient selon le terrain, l’ouvrage et les phases du chantier. Les anticiper permet de prévoir les protections adaptées avant l’arrivée des équipes.' },
      { q: 'La coordination sécurité concerne-t-elle les petits chantiers ?', a: 'Tout chantier présente des risques. Contactez-nous pour définir le niveau d’accompagnement adapté à votre projet.' },
      { q: 'Peut-on la combiner avec la maîtrise d’œuvre ?', a: 'Oui. Les deux prestations se complètent et peuvent être associées à nos autres services, jusqu’à la construction clé en main.' },
    ],
    cta: 'Sécurisez votre chantier à Abidjan : décrivez-nous votre projet, nous définissons les mesures adaptées.',
    schemaName: 'Coordination sécurité sur chantier',
    schemaType: 'Coordination santé et sécurité de chantier',
    schemaDescription: 'Identification des risques, organisation des accès et des zones de travail, suivi des mesures de prévention sur chantier à Abidjan.',
  },
};
