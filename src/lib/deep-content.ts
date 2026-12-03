// Contenu approfondi pour les pages signalées « non indexées » par Google Search Console.
// Objectif : du texte propre à chaque prestation (méthode, contexte local, questions fréquentes)
// pour que la page ne ressemble plus aux autres pages générées par le même gabarit.
// Aucun prix, délai, volume ou marque n'est indiqué : à ajouter seulement si ENCACI peut les garantir.

export type DeepContent = {
  methodTitle: string;
  steps: [string, string][];
  localTitle: string;
  local: string[];
  pointsTitle: string;
  points: string[];
  extraFaq: [string, string][];
};

export const deepContent: Record<string, DeepContent> = {
  'leve-topographique-et-bornage': {
    methodTitle: 'Comment se déroule un levé topographique avec ENCACI ?',
    steps: [
      ['Collecte des documents existants', 'Nous rassemblons les pièces disponibles sur la parcelle (extrait de plan cadastral, lettre d’attribution, ACD ou titre foncier, plan de lotissement) afin de connaître les limites théoriques avant de se rendre sur le terrain.'],
      ['Reconnaissance du site', 'Une première visite permet de repérer les bornes existantes, les clôtures voisines, la végétation, les accès, les réseaux visibles et les éventuelles constructions déjà présentes.'],
      ['Relevé des points et des altitudes', 'Le terrain est relevé point par point : limites, angles, niveaux, talus, fossés et éléments remarquables. Ces mesures servent à établir le plan et à calculer les pentes.'],
      ['Restitution du plan topographique', 'Les données sont traitées pour produire un plan coté, avec les courbes de niveau ou les points altimétriques utiles à l’architecte, à l’ingénieur structure et à l’équipe de terrassement.'],
      ['Bornage et repérage des limites', 'Lorsque le projet le nécessite, les limites de la parcelle sont matérialisées sur le terrain afin d’implanter la clôture et le bâtiment sans empiéter chez les voisins.'],
    ],
    localTitle: 'Pourquoi le levé topographique est décisif à Abidjan',
    local: [
      'Dans le Grand Abidjan, de nombreux terrains présentent des pentes marquées (plateaux de Cocody, Angré, Riviera, Bingerville) ou au contraire des zones basses où l’eau de pluie s’accumule pendant la grande saison des pluies. Connaître précisément les niveaux du terrain permet d’anticiper l’écoulement des eaux, le volume de terrassement et la hauteur du soubassement.',
      'Les lotissements récents à Yopougon, Abobo, Anyama, Songon ou Bingerville se développent rapidement, et les limites entre parcelles ne sont pas toujours matérialisées. Un repérage fiable des limites avant de construire la clôture évite des litiges de voisinage coûteux et des démolitions.',
      'Le plan topographique est aussi une pièce utile pour plusieurs démarches : préparation du dossier de permis de construire, conception architecturale, étude des réseaux et implantation du bâtiment sur le terrain.',
    ],
    pointsTitle: 'Ce que vous obtenez à l’issue du levé',
    points: ['Un plan coté de votre parcelle avec ses limites', 'Les niveaux et pentes du terrain', 'La position des éléments existants (arbres, constructions, réseaux visibles)', 'Une base fiable pour l’architecte et l’ingénieur structure', 'Des repères pour implanter la clôture et le bâtiment'],
    extraFaq: [
      ['Quelle différence entre levé topographique et bornage ?', 'Le levé topographique mesure le terrain (limites, niveaux, éléments présents) pour produire un plan. Le bornage consiste à matérialiser les limites de la parcelle sur le terrain. Les deux sont complémentaires avant de construire.'],
      ['Faut-il un levé topographique pour un terrain plat ?', 'Oui. Un terrain qui paraît plat présente souvent de légères pentes qui comptent pour l’évacuation des eaux pluviales et pour la hauteur du soubassement. Le levé évite les mauvaises surprises au terrassement.'],
      ['Quels documents préparer avant le levé ?', 'Tout document relatif à la parcelle : plan de lotissement, lettre d’attribution, ACD ou titre foncier, ancien plan s’il existe. Nous vous indiquons les pièces utiles selon votre situation.'],
    ],
  },

  'plans-techniques': {
    methodTitle: 'Notre démarche pour établir les plans techniques',
    steps: [
      ['Lecture des plans d’architecture', 'Nous partons des plans validés du bâtiment pour connaître l’usage de chaque pièce, les hauteurs sous plafond, l’emplacement des cloisons et des ouvertures.'],
      ['Recensement des besoins', 'Avec vous, nous listons les équipements prévus : points lumineux, prises, appareils de cuisine, salles d’eau, climatiseurs, chauffe-eau, réseau informatique, éventuel système solaire ou groupe électrogène.'],
      ['Plan d’électricité', 'Implantation des circuits, des prises, des interrupteurs, des points lumineux et du tableau de distribution, avec la séparation des circuits selon les usages.'],
      ['Plan de plomberie et d’assainissement intérieur', 'Tracé des alimentations en eau froide et eau chaude, des évacuations et des pentes jusqu’aux regards et à l’assainissement extérieur.'],
      ['Plan de climatisation et de ventilation (CVC)', 'Positionnement des unités intérieures et extérieures, parcours des liaisons frigorifiques et évacuation des condensats, ventilation des pièces humides.'],
      ['Coordination avec la structure', 'Les réservations dans les dalles, poutres et murs sont repérées avant le coulage du béton pour éviter de casser la structure après coup.'],
    ],
    localTitle: 'Des plans adaptés au climat et aux réseaux d’Abidjan',
    local: [
      'Sous le climat chaud et humide d’Abidjan, la climatisation représente une part importante des besoins électriques d’un logement ou d’un bureau. Les plans techniques permettent de prévoir les bonnes sections de câbles, des circuits dédiés et des emplacements accessibles pour l’entretien des climatiseurs.',
      'Les coupures d’électricité et les variations de pression d’eau conduisent souvent à prévoir un onduleur, un groupe électrogène, une installation solaire, une citerne ou un surpresseur. Les intégrer dès les plans évite des raccordements improvisés en fin de chantier.',
      'Des plans techniques clairs facilitent aussi l’établissement d’un devis précis, la coordination entre électriciens, plombiers et frigoristes, et l’entretien futur du bâtiment.',
    ],
    pointsTitle: 'Les plans techniques couvrent notamment',
    points: ['Électricité : circuits, prises, éclairage, tableau', 'Plomberie : eau froide, eau chaude, évacuations', 'Climatisation et ventilation (CVC)', 'Courant faible : réseau, interphone, vidéosurveillance', 'Réservations dans la structure béton', 'Équipements de secours et d’énergie solaire'],
    extraFaq: [
      ['Pourquoi faire des plans techniques avant de construire ?', 'Ils permettent de prévoir les réservations dans le béton, de dimensionner les installations et de chiffrer précisément les travaux. Sans plans, les réseaux sont souvent ajoutés en saignées, ce qui fragilise les murs et augmente les reprises.'],
      ['Les plans techniques servent-ils pour un immeuble ?', 'Oui, ils sont indispensables pour les immeubles, bureaux et commerces, où plusieurs logements ou locaux partagent des colonnes d’eau, des gaines techniques et des tableaux électriques.'],
      ['Peut-on faire des plans techniques pour une rénovation ?', 'Oui. Nous relevons l’existant puis établissons les plans des nouvelles installations en tenant compte des contraintes du bâtiment.'],
    ],
  },

  'amenagement-exterieur': {
    methodTitle: 'Les étapes de votre aménagement extérieur',
    steps: [
      ['Relevé et analyse de la parcelle', 'Surface disponible, pentes, orientation au soleil, accès, réseaux enterrés et points bas où l’eau stagne sont observés avant toute proposition.'],
      ['Conception du plan d’aménagement', 'Nous organisons les circulations piétonnes et véhicules, les zones de stationnement, de détente, de jardin et les espaces techniques (citerne, groupe électrogène, poubelles).'],
      ['Gestion des eaux pluviales', 'Pentes, caniveaux, regards et zones d’infiltration sont prévus pour que la pluie s’évacue sans inonder la cour ni les pièces du rez-de-chaussée.'],
      ['Réalisation des sols extérieurs', 'Pavés, dallage, béton désactivé, gravier ou terrasse : les revêtements sont posés sur une fondation adaptée au passage prévu.'],
      ['Plantations et espaces verts', 'Gazon, haies, arbustes et arbres sont choisis pour supporter le climat tropical humide et s’adapter à l’entretien souhaité.'],
      ['Finitions et éclairage', 'Bordures, jardinières, éclairage des allées et de la façade complètent l’ensemble.'],
    ],
    localTitle: 'Un aménagement extérieur pensé pour le climat ivoirien',
    local: [
      'À Abidjan, les fortes pluies de mai à juillet et d’octobre à novembre mettent à l’épreuve les cours et les allées. Un aménagement réussi commence par la maîtrise de l’eau : pentes vers les caniveaux, revêtements perméables lorsque c’est possible et regards accessibles pour l’entretien.',
      'Le soleil et la chaleur conduisent à créer des zones d’ombre (pergola, arbres, auvent) et à choisir des revêtements qui ne deviennent pas brûlants. Les espèces végétales locales demandent généralement moins d’arrosage et d’entretien.',
      'Pour une villa à Cocody, Riviera ou Bingerville comme pour une résidence ou des bureaux, l’aménagement extérieur valorise l’entrée du bâtiment et améliore le confort quotidien des occupants.',
    ],
    pointsTitle: 'Éléments que nous pouvons réaliser',
    points: ['Allées, cours et parkings pavés', 'Terrasses et espaces de détente', 'Pelouses, haies, massifs et plantations', 'Caniveaux et gestion des eaux pluviales', 'Bordures, jardinières et murets', 'Éclairage des abords'],
    extraFaq: [
      ['Quel revêtement choisir pour une cour à Abidjan ?', 'Le choix dépend du passage (piétons ou véhicules), de l’esthétique souhaitée et de la gestion de l’eau. Les pavés autobloquants sont fréquents pour les cours carrossables ; d’autres solutions sont possibles selon votre projet.'],
      ['Peut-on aménager l’extérieur d’une maison déjà habitée ?', 'Oui. Nous organisons les travaux pour maintenir un accès à la maison et limiter la gêne pendant le chantier.'],
      ['Comment éviter les flaques et inondations dans la cour ?', 'En prévoyant des pentes, des caniveaux et des regards dimensionnés pour les pluies locales, et en raccordant ces ouvrages à un exutoire adapté.'],
    ],
  },

  'eclairage-exterieur': {
    methodTitle: 'Comment nous concevons votre éclairage extérieur',
    steps: [
      ['Identification des zones à éclairer', 'Portail, allées, parking, façade, terrasse, piscine, jardin et périmètre de clôture : chaque zone a un besoin différent de sécurité ou d’ambiance.'],
      ['Choix des types de luminaires', 'Projecteurs, appliques murales, bornes, spots encastrés au sol ou lampadaires sont choisis pour leur usage et leur résistance à l’eau et à la poussière.'],
      ['Étude des circuits et des commandes', 'Les circuits extérieurs sont séparés et protégés ; ils peuvent être commandés par interrupteur, minuterie, détecteur de présence ou interrupteur crépusculaire.'],
      ['Pose des réseaux enterrés', 'Les câbles passent dans des fourreaux enterrés avec des regards de tirage, coordonnés avec les travaux de VRD et d’aménagement extérieur.'],
      ['Installation, réglage et essais', 'Les luminaires sont posés, orientés pour éviter l’éblouissement, puis testés avant la remise des installations.'],
    ],
    localTitle: 'Sécurité et ambiance : l’éclairage extérieur à Abidjan',
    local: [
      'La nuit tombe tôt et rapidement en Côte d’Ivoire, toute l’année. Un éclairage bien réparti autour du bâtiment renforce la sécurité des occupants et complète la vidéosurveillance et le gardiennage.',
      'L’humidité, les fortes pluies et la chaleur imposent des luminaires et des boîtiers de raccordement adaptés à l’extérieur, ainsi qu’une protection électrique dédiée aux circuits du jardin et de la piscine.',
      'Pour limiter la consommation, l’éclairage LED, les détecteurs de présence et les solutions alimentées par énergie solaire sont des options à étudier selon les zones et l’usage.',
    ],
    pointsTitle: 'Espaces que nous éclairons',
    points: ['Portail et entrée', 'Allées et parking', 'Façades du bâtiment', 'Terrasses et espaces de détente', 'Piscine et ses abords', 'Clôture et périmètre'],
    extraFaq: [
      ['L’éclairage extérieur peut-il fonctionner à l’énergie solaire ?', 'Oui, certaines zones peuvent être équipées de luminaires solaires autonomes ou raccordées à une installation solaire. Nous étudions la solution la plus adaptée à chaque usage.'],
      ['Comment protéger l’éclairage extérieur de la pluie ?', 'Par le choix de luminaires prévus pour l’extérieur, des boîtiers de raccordement étanches, des câbles en fourreaux et une protection électrique dédiée.'],
      ['Peut-on automatiser l’allumage ?', 'Oui, avec une minuterie, un détecteur de présence ou un interrupteur crépusculaire qui allume l’éclairage à la tombée de la nuit.'],
    ],
  },

  piscine: {
    methodTitle: 'Les étapes de construction de votre piscine',
    steps: [
      ['Étude du projet et implantation', 'Nous définissons avec vous la forme, les dimensions, la profondeur et l’emplacement du bassin selon la parcelle, l’ensoleillement, l’accès des engins et la distance aux limites.'],
      ['Terrassement et fouille', 'La fouille est ouverte aux dimensions du bassin, en tenant compte de la nature du sol et de la présence éventuelle d’eau dans le terrain.'],
      ['Structure du bassin', 'Radier et parois sont réalisés en béton armé ou en maçonnerie armée selon l’étude, avec les réservations pour les pièces à sceller (skimmers, refoulements, bonde de fond, projecteurs).'],
      ['Réseaux et local technique', 'Canalisations, pompe, filtre et coffret électrique sont installés dans un local technique accessible et ventilé.'],
      ['Étanchéité et revêtement', 'L’étanchéité du bassin est réalisée puis recouverte du revêtement choisi (carrelage, mosaïque, enduit ou autre solution).'],
      ['Plage, abords et mise en eau', 'Margelles, plage, évacuation des eaux de surface et sécurité des abords sont réalisées, puis le bassin est mis en eau et la filtration réglée.'],
    ],
    localTitle: 'Construire une piscine à Abidjan : les points d’attention',
    local: [
      'Le climat chaud d’Abidjan permet de profiter d’une piscine toute l’année, mais l’ensoleillement et les pluies abondantes influencent le traitement de l’eau. Une filtration correctement dimensionnée et un local technique bien placé facilitent l’entretien.',
      'Dans certaines zones proches de la lagune ou en bas de pente, l’eau peut être présente dans le sol. L’étude du terrain permet d’adapter la structure du bassin et de prévoir, si nécessaire, des dispositions contre la poussée de l’eau.',
      'Une piscine se conçoit avec ses abords : plage antidérapante, évacuation des eaux de pluie, éclairage, clôture ou dispositif de sécurité pour les enfants, et intégration dans l’aménagement paysager.',
    ],
    pointsTitle: 'Ce que comprend un projet de piscine ENCACI',
    points: ['Étude d’implantation et de dimensions', 'Terrassement et structure du bassin', 'Étanchéité et revêtement', 'Filtration et local technique', 'Plage, margelles et abords', 'Éclairage et sécurité'],
    extraFaq: [
      ['Faut-il une étude de sol pour une piscine ?', 'Elle est recommandée, surtout pour un grand bassin ou un terrain en pente ou humide. Elle aide à adapter la structure du bassin au sol.'],
      ['Peut-on construire une piscine sur un terrain en pente ?', 'Oui, avec une conception adaptée : bassin partiellement enterré, murs de soutènement ou terrasses. Le levé topographique est alors indispensable.'],
      ['Peut-on ajouter une piscine à une maison existante ?', 'Oui, à condition de disposer d’un accès pour les engins et de vérifier l’emplacement des réseaux et des fondations existantes.'],
    ],
  },

  assainissement: {
    methodTitle: 'Notre méthode pour un assainissement durable',
    steps: [
      ['Analyse du terrain et des besoins', 'Nombre d’occupants, usages (logement, bureaux, commerce), nature du sol, pente, présence d’un réseau public d’égout et espace disponible orientent le choix du système.'],
      ['Choix et dimensionnement des ouvrages', 'Fosse septique, puisard ou puits perdu, regards, bac à graisse, caniveaux et drains sont dimensionnés selon les besoins et la capacité d’infiltration du sol.'],
      ['Implantation', 'Les ouvrages sont placés à distance du bâtiment, des limites, du forage ou du puits, et de manière à rester accessibles pour la vidange.'],
      ['Réalisation des ouvrages', 'Terrassement, construction des fosses et regards, pose des canalisations avec des pentes régulières et des raccords étanches.'],
      ['Gestion des eaux pluviales', 'Caniveaux, gouttières et drains éloignent l’eau de pluie des fondations et évitent la saturation du système d’eaux usées.'],
      ['Contrôle et remblaiement', 'Les écoulements et l’étanchéité sont vérifiés avant le remblaiement et la remise en état de la surface.'],
    ],
    localTitle: 'Assainissement à Abidjan : éviter remontées et inondations',
    local: [
      'Dans de nombreux quartiers du Grand Abidjan, les constructions ne sont pas raccordées à un réseau public d’égout : l’assainissement autonome (fosse septique et puisard) doit alors être conçu avec soin. Un ouvrage sous-dimensionné se remplit vite et provoque odeurs et refoulements.',
      'Les sols argileux et les nappes proches de la surface, fréquents dans les zones basses et près de la lagune, réduisent la capacité d’infiltration. Le choix du système et l’emplacement du puisard doivent en tenir compte.',
      'Les pluies tropicales intenses imposent de séparer les eaux pluviales des eaux usées et de prévoir des caniveaux suffisants pour protéger le bâtiment, la cour et les fondations.',
    ],
    pointsTitle: 'Ouvrages d’assainissement que nous réalisons',
    points: ['Fosses septiques', 'Puisards et puits perdus', 'Regards de visite et de branchement', 'Bacs à graisse', 'Caniveaux et drainage', 'Raccordement au réseau public lorsqu’il existe'],
    extraFaq: [
      ['Quelle est la différence entre fosse septique et puisard ?', 'La fosse septique reçoit les eaux usées et assure un premier traitement. Le puisard (ou puits perdu) permet ensuite l’infiltration des eaux prétraitées dans le sol.'],
      ['Où placer la fosse septique ?', 'À distance du bâtiment, des limites de propriété et de tout puits ou forage, dans un endroit accessible au camion de vidange. L’implantation est définie lors de l’étude.'],
      ['Que faire si ma fosse se remplit trop vite ?', 'Cela peut venir d’un sous-dimensionnement, d’un sol peu perméable ou d’eaux pluviales mal séparées. Un diagnostic permet de proposer des travaux de reprise adaptés.'],
    ],
  },

  'citerne-forage-chateau-eau': {
    methodTitle: 'Comment nous mettons en place votre alimentation en eau',
    steps: [
      ['Évaluation des besoins en eau', 'Nombre d’occupants, usages domestiques ou professionnels, arrosage, piscine : les besoins quotidiens déterminent le volume de stockage et la solution de pompage.'],
      ['Choix de la solution', 'Citerne enterrée ou aérienne, forage, château d’eau, surpresseur : la solution est définie selon la régularité du réseau public, l’espace disponible et votre projet.'],
      ['Implantation des ouvrages', 'Les ouvrages sont placés à distance de la fosse septique et du puisard, en tenant compte des accès pour l’entretien et de la pression souhaitée aux robinets.'],
      ['Réalisation', 'Construction de la citerne ou du support de château d’eau, réalisation du forage par une équipe spécialisée, pose de la pompe et des équipements.'],
      ['Raccordement et distribution', 'Raccordement au réseau public et à la plomberie intérieure, avec les vannes, clapets et protections nécessaires.'],
      ['Essais et mise en service', 'Vérification de l’étanchéité, du fonctionnement de la pompe et de la pression dans l’ensemble du bâtiment.'],
    ],
    localTitle: 'Sécuriser l’eau de votre bâtiment à Abidjan',
    local: [
      'Dans plusieurs communes d’Abidjan et de sa périphérie (Bingerville, Anyama, Songon, Grand-Bassam), la distribution d’eau peut être irrégulière ou la pression insuffisante aux étages. Une citerne associée à un surpresseur ou à un château d’eau garantit une alimentation continue.',
      'Le forage offre une ressource indépendante lorsque le réseau public n’est pas disponible. Sa réalisation et l’usage de l’eau doivent tenir compte de la qualité de la nappe et de la distance aux ouvrages d’assainissement.',
      'Pour les immeubles, résidences et bureaux, le stockage et la surpression sont à prévoir dès la conception, en lien avec les plans de plomberie et la structure qui supportera les réservoirs.',
    ],
    pointsTitle: 'Solutions que nous proposons',
    points: ['Citernes enterrées ou en surface', 'Forages', 'Châteaux d’eau et supports de réservoirs', 'Surpresseurs et pompes', 'Raccordement au réseau public', 'Raccordement à la plomberie intérieure'],
    extraFaq: [
      ['Citerne ou château d’eau : que choisir ?', 'La citerne enterrée stocke un volume important sans encombrer la parcelle et fonctionne avec une pompe ou un surpresseur. Le château d’eau distribue l’eau par gravité. Le choix dépend de l’espace, du budget et de la pression souhaitée.'],
      ['L’eau de forage est-elle potable ?', 'Cela dépend de la nappe. Une analyse de l’eau est recommandée avant un usage alimentaire, et un traitement peut être nécessaire.'],
      ['Peut-on installer une citerne dans une maison existante ?', 'Oui. Nous étudions l’emplacement disponible et le raccordement à la plomberie existante.'],
    ],
  },

  fondations: {
    methodTitle: 'Les étapes de réalisation des fondations',
    steps: [
      ['Analyse de l’étude de sol et de structure', 'Le type de fondation (semelles isolées, semelles filantes, radier, longrines) et ses dimensions sont définis à partir de l’étude de sol et des plans de l’ingénieur structure.'],
      ['Implantation de l’ouvrage', 'Les axes du bâtiment sont reportés sur le terrain avec des chaises d’implantation, en respectant les limites de la parcelle et les plans.'],
      ['Ouverture des fouilles', 'Les fouilles sont creusées jusqu’au bon sol, à la profondeur prévue, puis nettoyées avant le béton de propreté.'],
      ['Béton de propreté', 'Une fine couche de béton protège les armatures de la terre et fournit une surface propre pour poser le ferraillage.'],
      ['Ferraillage et coffrage', 'Les armatures sont façonnées et posées selon les plans de ferraillage, avec les cales d’enrobage, et les coffrages sont mis en place.'],
      ['Coulage et cure du béton', 'Le béton est coulé, vibré, puis maintenu humide pendant sa prise pour atteindre sa résistance. Les fondations sont ensuite contrôlées avant de poursuivre le soubassement.'],
    ],
    localTitle: 'Des fondations adaptées aux sols d’Abidjan',
    local: [
      'Les sols du Grand Abidjan sont variés : terres latéritiques sur les plateaux, sables en bordure de lagune et de mer, argiles et sols humides dans les bas-fonds. Une même fondation ne convient pas partout : l’étude de sol est la meilleure assurance contre les fissures et les tassements.',
      'Pour un immeuble R+2, R+5 ou plus, comme ceux que nous avons réalisés à Cocody, les charges sont importantes et le dimensionnement des fondations doit suivre strictement les calculs de l’ingénieur structure.',
      'La saison des pluies peut inonder les fouilles. L’organisation du chantier prévoit le pompage de l’eau et la protection des fouilles avant le coulage du béton.',
    ],
    pointsTitle: 'Types de fondations que nous réalisons',
    points: ['Semelles isolées sous poteaux', 'Semelles filantes sous murs', 'Longrines de liaison', 'Radiers généraux', 'Fondations de clôtures et d’ouvrages annexes', 'Fondations de châteaux d’eau et de réservoirs'],
    extraFaq: [
      ['Quelle profondeur pour les fondations d’une maison ?', 'La profondeur dépend de la nature du sol et des charges du bâtiment. Elle est fixée par l’étude de sol et l’étude de structure, et non par une règle unique.'],
      ['Peut-on prévoir des fondations pour un futur étage ?', 'Oui, c’est même recommandé si vous envisagez d’ajouter un niveau plus tard. L’étude de structure tient alors compte des charges futures.'],
      ['Pourquoi des fissures apparaissent-elles sur certaines maisons ?', 'Souvent à cause de fondations inadaptées au sol, d’un tassement différentiel ou d’une mauvaise gestion de l’eau autour du bâtiment. Une étude de sol et un ferraillage conforme limitent ces risques.'],
    ],
  },

  cloisonnement: {
    methodTitle: 'Comment nous réalisons la distribution intérieure',
    steps: [
      ['Lecture des plans et traçage', 'Les cloisons sont tracées au sol et au plafond selon les plans d’architecture, avec l’emplacement des portes et des passages.'],
      ['Choix du type de cloison', 'Maçonnerie en briques ou parpaings pour les pièces humides et les séparations durables, plaques de plâtre sur ossature pour les cloisons légères et modulables.'],
      ['Intégration des réseaux', 'Les gaines électriques, canalisations et boîtiers sont prévus pendant le montage pour éviter des saignées après coup.'],
      ['Montage des cloisons', 'Élévation de la maçonnerie ou montage de l’ossature et vissage des plaques, avec isolation acoustique lorsque nécessaire.'],
      ['Préparation des surfaces', 'Enduits sur maçonnerie ou traitement des joints sur plaques : les cloisons sont prêtes à recevoir peinture, faïence ou carrelage.'],
    ],
    localTitle: 'Bien cloisonner une villa, un appartement ou des bureaux à Abidjan',
    local: [
      'Dans les immeubles et bureaux d’Abidjan, les plateaux sont souvent livrés ouverts puis cloisonnés selon les besoins des occupants. Les cloisons légères permettent de réorganiser les espaces sans travaux lourds.',
      'Dans les salles d’eau, cuisines et pièces exposées à l’humidité, la maçonnerie ou des plaques adaptées aux milieux humides sont à privilégier, avec une étanchéité sous carrelage.',
      'Le confort acoustique entre chambres et pièces de vie est un critère important dans les logements collectifs : le choix des matériaux et le traitement des jonctions limitent la transmission du bruit.',
    ],
    pointsTitle: 'Nous réalisons notamment',
    points: ['Cloisons en briques ou parpaings', 'Cloisons en plaques de plâtre sur ossature', 'Doublages de murs', 'Cloisons de salles d’eau', 'Séparations de bureaux et de commerces', 'Isolation acoustique entre pièces'],
    extraFaq: [
      ['Cloison en plâtre ou en briques : que choisir ?', 'La brique est robuste et adaptée aux pièces humides. La plaque de plâtre est plus légère, rapide à poser et facile à modifier. Le choix dépend de l’usage de la pièce et du projet.'],
      ['Peut-on fixer des meubles sur une cloison en plaques de plâtre ?', 'Oui, avec des renforts prévus dans l’ossature et des chevilles adaptées. Il est préférable d’anticiper l’emplacement des charges lourdes.'],
      ['Intervenez-vous pour réaménager un plateau de bureaux ?', 'Oui. Nous adaptons la distribution intérieure aux besoins de votre activité, en coordination avec l’électricité et la climatisation.'],
    ],
  },

  'courant-faible': {
    methodTitle: 'Notre démarche pour vos installations courant faible',
    steps: [
      ['Analyse des besoins', 'Nombre de postes informatiques, couverture Wi-Fi, points TV, interphone ou visiophone, caméras, alarme, contrôle d’accès : les besoins sont recensés par pièce et par zone.'],
      ['Conception des réseaux', 'Plan des prises réseau, emplacement de la baie de brassage, parcours des câbles, position des caméras et des détecteurs.'],
      ['Pose des chemins de câbles et gaines', 'Les cheminements sont réalisés séparément des câbles électriques pour limiter les perturbations, idéalement pendant le gros œuvre ou le second œuvre.'],
      ['Câblage et installation des équipements', 'Tirage des câbles, raccordement des prises, de la baie, des caméras, de l’enregistreur, de l’interphone et de l’alarme.'],
      ['Tests et paramétrage', 'Vérification des liaisons, réglage des caméras, configuration de l’accès à distance et présentation du fonctionnement aux utilisateurs.'],
    ],
    localTitle: 'Connectivité et sécurité des bâtiments à Abidjan',
    local: [
      'Villas, résidences, bureaux et commerces à Abidjan ont de plus en plus besoin d’un réseau informatique fiable, d’une vidéosurveillance consultable à distance et d’un contrôle des accès. Ces installations sont plus propres et plus durables lorsqu’elles sont prévues dès la construction.',
      'Les coupures d’électricité rendent utile l’alimentation des équipements sensibles (box, enregistreur, alarme) par un onduleur, voire par l’installation solaire ou le groupe électrogène.',
      'La vidéosurveillance et l’éclairage extérieur se conçoivent ensemble : une caméra n’est efficace que si la zone filmée est correctement éclairée la nuit.',
    ],
    pointsTitle: 'Systèmes courant faible que nous installons',
    points: ['Réseau informatique (RJ45) et Wi-Fi', 'Prises TV et antenne', 'Interphone et visiophone', 'Vidéosurveillance', 'Alarme anti-intrusion', 'Contrôle d’accès'],
    extraFaq: [
      ['Qu’appelle-t-on courant faible ?', 'Ce sont les installations à faible tension qui transportent des signaux plutôt que de l’énergie : réseau informatique, téléphone, télévision, interphone, vidéosurveillance, alarme et contrôle d’accès.'],
      ['Peut-on consulter les caméras depuis son téléphone ?', 'Oui, la plupart des systèmes de vidéosurveillance actuels le permettent lorsqu’ils sont raccordés à Internet et correctement paramétrés.'],
      ['Peut-on installer le courant faible dans un bâtiment existant ?', 'Oui, avec des goulottes ou des passages adaptés. L’installation est toutefois plus discrète lorsqu’elle est prévue pendant les travaux.'],
    ],
  },

  'energie-solaire-et-secours': {
    methodTitle: 'Comment nous concevons votre solution d’énergie',
    steps: [
      ['Bilan des consommations', 'Nous listons les appareils (éclairage, climatisation, réfrigérateurs, pompes, informatique) et leurs durées d’utilisation pour estimer les besoins.'],
      ['Définition des usages à secourir', 'Faut-il tout le bâtiment ou seulement les circuits essentiels (éclairage, prises, pompe, sécurité) en cas de coupure ? Ce choix oriente le dimensionnement.'],
      ['Choix de la solution', 'Installation solaire avec ou sans batteries, onduleur, groupe électrogène, ou combinaison de ces solutions selon votre budget et vos priorités.'],
      ['Étude de l’implantation', 'Orientation et inclinaison des panneaux, résistance de la toiture ou de la structure support, emplacement des batteries, de l’onduleur et du groupe dans un local ventilé.'],
      ['Installation et raccordement', 'Pose des panneaux, câblage, protections électriques, inverseur de source et raccordement au tableau existant ou neuf.'],
      ['Mise en service et conseils d’utilisation', 'Essais de fonctionnement, basculement entre sources, et explications sur la surveillance et l’entretien du système.'],
    ],
    localTitle: 'Énergie solaire et continuité électrique en Côte d’Ivoire',
    local: [
      'La Côte d’Ivoire bénéficie d’un bon ensoleillement tout au long de l’année, ce qui rend l’énergie solaire intéressante pour réduire la facture d’électricité et gagner en autonomie, que ce soit pour une villa, un immeuble ou des bureaux.',
      'Les coupures de courant perturbent la vie quotidienne et l’activité professionnelle. Un onduleur, un groupe électrogène ou des batteries permettent de maintenir les usages essentiels pendant ces interruptions.',
      'Une installation bien conçue tient compte de la chaleur : les onduleurs et batteries doivent être placés dans un local ventilé et ombragé pour préserver leur durée de vie.',
    ],
    pointsTitle: 'Équipements que nous installons',
    points: ['Panneaux solaires photovoltaïques', 'Onduleurs et convertisseurs', 'Batteries de stockage', 'Groupes électrogènes', 'Inverseurs de source', 'Éclairage et pompage solaires'],
    extraFaq: [
      ['Le solaire peut-il alimenter la climatisation ?', 'C’est possible, mais la climatisation consomme beaucoup. Le dimensionnement doit en tenir compte ; souvent, on choisit de secourir en priorité les usages essentiels.'],
      ['Faut-il des batteries pour une installation solaire ?', 'Pas obligatoirement. Sans batteries, le solaire alimente le bâtiment en journée. Avec batteries, l’énergie est stockée pour la soirée et les coupures.'],
      ['Peut-on combiner solaire et groupe électrogène ?', 'Oui. Le solaire couvre une partie des besoins et le groupe prend le relais lorsque l’ensoleillement ou les batteries ne suffisent pas.'],
    ],
  },

  'location-engins': {
    methodTitle: 'Comment se déroule une location d’engins avec ENCACI',
    steps: [
      ['Expression du besoin', 'Vous nous décrivez les travaux : débroussaillage, terrassement, chargement de déblais, compactage, transport ou levage de charges.'],
      ['Visite ou analyse du site', 'Accès, largeur des voies, nature du sol, présence de réseaux aériens ou enterrés et contraintes du voisinage sont pris en compte.'],
      ['Choix des engins', 'Pelle, chargeuse, niveleuse, compacteur, camion-benne ou matériel de levage : le matériel est choisi selon la tâche et le terrain.'],
      ['Organisation de la mise à disposition', 'Dates, transport des engins jusqu’au chantier, présence d’un conducteur si nécessaire et coordination avec vos équipes.'],
      ['Suivi et restitution', 'Suivi de l’utilisation pendant la location puis récupération du matériel à la fin des travaux.'],
    ],
    localTitle: 'Des engins adaptés aux chantiers du Grand Abidjan',
    local: [
      'Les chantiers d’Abidjan vont de la parcelle de lotissement à Yopougon ou Bingerville aux grands terrains en périphérie. Un engin trop gros ne passe pas toujours par les voies d’accès ; un engin trop petit ralentit le chantier. Le bon choix fait gagner du temps.',
      'Pendant la saison des pluies, les sols deviennent glissants et peu portants. L’organisation de la location tient compte de la météo et de l’état du terrain.',
      'Associer la location d’engins à nos équipes de terrassement, de démolition ou de VRD permet de coordonner le matériel et la main-d’œuvre sur un même chantier.',
    ],
    pointsTitle: 'Travaux pour lesquels louer un engin',
    points: ['Débroussaillage et dessouchage', 'Terrassement, déblai et remblai', 'Chargement et évacuation des déblais', 'Nivellement et compactage', 'Démolition', 'Manutention et levage'],
    extraFaq: [
      ['Louez-vous des engins avec chauffeur ?', 'Cela peut être prévu selon la demande et le type de matériel. Précisez-le lors de votre demande de devis.'],
      ['Intervenez-vous en dehors d’Abidjan ?', 'ENCACI intervient à Abidjan et partout en Côte d’Ivoire. Les conditions de transport des engins sont étudiées pour chaque chantier.'],
      ['Comment demander une location d’engin ?', 'Contactez-nous au 07 57 59 68 05 ou via la page contact en précisant la nature des travaux, le lieu du chantier et la période souhaitée.'],
    ],
  },
};

// Contenu approfondi des pages de domaine (pages « famille de services »).
export type DomainDeepContent = {
  title: string;
  paragraphs: string[];
  stepsTitle: string;
  steps: [string, string][];
  faq: [string, string][];
};

export const domainDeepContent: Record<string, DomainDeepContent> = {
  finitions: {
    title: 'Travaux de finition à Abidjan : la qualité qui se voit',
    paragraphs: [
      'Les finitions sont la partie du chantier que vous voyez et touchez chaque jour : murs, sols, peintures, portes, placards, cuisine, prises et sanitaires. Chez ENCACI, nous les organisons comme un ensemble cohérent, afin que chaque corps de métier prépare correctement le travail du suivant.',
      'Sous le climat chaud et humide d’Abidjan, des finitions bien exécutées doivent aussi résister à l’humidité, aux fortes pluies et au soleil. Le choix des enduits, des peintures et des revêtements tient compte de l’exposition des façades, de l’usage des pièces et de la facilité d’entretien.',
      'Que vous construisiez une villa à Cocody ou Bingerville, un immeuble à Marcory ou des bureaux au Plateau, ou que vous rénoviez un logement existant, nous intervenons sur l’ensemble des travaux de finition jusqu’à la réception et à la livraison de l’ouvrage.',
    ],
    stepsTitle: 'L’ordre des travaux de finition',
    steps: [
      ['Enduits et crépissage', 'Les murs intérieurs et extérieurs sont dressés et protégés : c’est la base de toute peinture ou de tout revêtement.'],
      ['Chape et ragréage', 'Les sols sont mis à niveau pour recevoir carrelage, marbre ou parquet sans défaut de planéité.'],
      ['Revêtements de sols et murs', 'Carrelage, faïence, marbre et parquet sont posés selon un calepinage défini à l’avance.'],
      ['Menuiseries intérieures et agencements', 'Portes, placards, cuisine et dressing sont posés et réglés.'],
      ['Peinture', 'Impression puis couches de finition sur murs, plafonds et façades.'],
      ['Appareillage final', 'Prises, interrupteurs, luminaires et sanitaires sont installés et testés.'],
      ['Nettoyage, réception et livraison', 'Le bâtiment est nettoyé, vérifié avec vous et livré prêt à être habité.'],
    ],
    faq: [
      ['Quels travaux font partie des finitions ?', 'Enduits, chapes, carrelage et revêtements, peinture, menuiserie intérieure, cuisine et dressing, décoration, appareillage électrique et sanitaire, nettoyage de fin de chantier, puis réception des travaux.'],
      ['Pouvez-vous réaliser uniquement les finitions d’un bâtiment ?', 'Oui. Nous pouvons reprendre un bâtiment livré en gros œuvre ou en second œuvre et réaliser l’ensemble des finitions, après une visite pour vérifier l’état des supports.'],
      ['Intervenez-vous pour la rénovation de finitions ?', 'Oui : réfection de peinture, remplacement de carrelage, nouvelle cuisine ou nouveaux placards, dans des logements, bureaux ou commerces existants.'],
      ['Comment obtenir un devis pour des travaux de finition ?', 'Contactez-nous au 07 57 59 68 05 ou via la page contact avec vos plans, des photos et la liste des travaux souhaités.'],
    ],
  },
};
