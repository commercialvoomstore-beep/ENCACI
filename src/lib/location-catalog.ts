// Catalogue du matériel de location (BTP). Chaque ligne commence par « Location ».
export type RentalCategory = { n: number; title: string; items: [string, string][] };
export const rentalCatalog: RentalCategory[] = [
 {
  "n": 1,
  "title": "Engins lourds et terrassement",
  "items": [
   [
    "Location de pelle hydraulique",
    "sur chenilles ou sur pneus"
   ],
   [
    "Location de mini-pelle",
    "1 à 8 tonnes, avec godets ou BRH"
   ],
   [
    "Location de tractopelle",
    "chargeuse-pelleteuse"
   ],
   [
    "Location de chargeuse sur pneus",
    "petite ou grande capacité"
   ],
   [
    "Location de bulldozer",
    "bouteur"
   ],
   [
    "Location de niveleuse",
    "grader"
   ],
   [
    "Location de tombereau",
    "articulé ou rigide"
   ],
   [
    "Location de dumper",
    "articulé ou rigide"
   ],
   [
    "Location de mini-dumper sur chenilles",
    "brouette motorisée"
   ],
   [
    "Location de trancheuse de sol",
    "pour réseaux enterrés"
   ],
   [
    "Location de foreuse",
    "pour pieux, puits et fondations profondes"
   ],
   [
    "Location de tarière hydraulique",
    "pour pieux et fondations profondes"
   ]
  ]
 },
 {
  "n": 2,
  "title": "Compactage et VRD (voirie et réseaux divers)",
  "items": [
   [
    "Location de rouleau compresseur monocylindre",
    "vibrant"
   ],
   [
    "Location de rouleau tandem",
    "pour enrobés et bitume"
   ],
   [
    "Location de pilonneuse",
    "dameuse sauteuse"
   ],
   [
    "Location de plaque vibrante",
    "unidirectionnelle ou réversible"
   ],
   [
    "Location de finisseur d’enrobés",
    ""
   ],
   [
    "Location de répandeuse de liant",
    ""
   ],
   [
    "Location de balayeuse de voirie",
    ""
   ]
  ]
 },
 {
  "n": 3,
  "title": "Transport et logistique de chantier",
  "items": [
   [
    "Location de camion",
    "benne, plateau, citerne, avec ou sans chauffeur"
   ],
   [
    "Location de camion-benne",
    "3,5 T, 6x4, 8x4, semi-remorque"
   ],
   [
    "Location de camion-plateau",
    "avec ou sans grue auxiliaire / bras de grue"
   ],
   [
    "Location de camion-grue",
    "camion à bras de grue pour charger et décharger"
   ],
   [
    "Location de camion-citerne à eau",
    "arroseuse"
   ],
   [
    "Location de porte-engins",
    "porte-char"
   ],
   [
    "Location de remorque porte-matériel",
    ""
   ]
  ]
 },
 {
  "n": 4,
  "title": "Levage et manutention",
  "items": [
   [
    "Location de grue à tour",
    "GMA"
   ],
   [
    "Location de grue à montage rapide",
    "GMR"
   ],
   [
    "Location de grue mobile automotrice",
    ""
   ],
   [
    "Location de chariot télescopique fixe ou rotatif",
    ""
   ],
   [
    "Location de chariot élévateur tout-terrain",
    ""
   ],
   [
    "Location de monte-matériaux / monte-charge de chantier",
    ""
   ],
   [
    "Location de treuil électrique / palan à chaîne ou à câble",
    ""
   ],
   [
    "Location de lève-plaques",
    "pour plaques de plâtre"
   ],
   [
    "Location de transpalette manuel ou électrique",
    ""
   ],
   [
    "Location de cric hydraulique / vérin de levage",
    ""
   ],
   [
    "Location de pince à bordures / pince de levage pour tuyaux béton",
    ""
   ]
  ]
 },
 {
  "n": 5,
  "title": "Travail en hauteur et accès",
  "items": [
   [
    "Location de nacelle élévatrice à ciseaux",
    "électrique ou diesel"
   ],
   [
    "Location de nacelle articulée ou télescopique",
    "bras articulé"
   ],
   [
    "Location de nacelle araignée",
    "pour accès étroits et sols fragiles"
   ],
   [
    "Location d’échafaudage fixe multidirectionnel",
    ""
   ],
   [
    "Location d’échafaudage de façade",
    ""
   ],
   [
    "Location d’échafaudage roulant",
    "aluminium ou acier"
   ],
   [
    "Location de plateforme individuelle roulante",
    "PIRL"
   ],
   [
    "Location d’échelle coulissante / escabeau professionnel",
    ""
   ]
  ]
 },
 {
  "n": 6,
  "title": "Béton, mortier et maçonnerie",
  "items": [
   [
    "Location de bétonnière thermique ou électrique",
    "de 160 L à 500 L"
   ],
   [
    "Location de camion-toupie",
    "malaxeur"
   ],
   [
    "Location de pompe à béton",
    "sur camion ou stationnaire"
   ],
   [
    "Location d’aiguille vibrante",
    "électrique, pneumatique ou haute fréquence"
   ],
   [
    "Location de règle vibrante",
    "pour tirage de dalles"
   ],
   [
    "Location de talocheuse mécanique",
    "hélicoptère à béton, simple ou double"
   ],
   [
    "Location de benne à béton",
    "à tuyau ou à ouverture latérale"
   ],
   [
    "Location de malaxeur électrique portatif",
    "pour colle, enduit, mortier"
   ],
   [
    "Location de machine à projeter",
    "crépi, enduit de façade, plâtre"
   ],
   [
    "Location de coupe-pavés / guillotine à blocs",
    ""
   ]
  ]
 },
 {
  "n": 7,
  "title": "Coffrage et étaiement",
  "items": [
   [
    "Location d’étais métalliques réglables",
    "télescopiques"
   ],
   [
    "Location de tours d’étaiement",
    "pour grandes hauteurs"
   ],
   [
    "Location de poutrelles bois (H20) ou aluminium",
    ""
   ],
   [
    "Location de banches métalliques",
    "coffrage de voiles"
   ],
   [
    "Location de panneaux de coffrage modulaire",
    ""
   ],
   [
    "Location de coffrages de poteaux",
    "carrés, rectangulaires, circulaires"
   ],
   [
    "Location de serre-joints de maçon",
    ""
   ]
  ]
 },
 {
  "n": 8,
  "title": "Démolition, sciage et perçage lourd",
  "items": [
   [
    "Location de brise-roche hydraulique (BRH)",
    "monté sur pelle ou mini-pelle"
   ],
   [
    "Location de marteau-piqueur / brise-béton",
    "électrique ou pneumatique"
   ],
   [
    "Location de perforateur-burineur",
    "SDS-Plus, SDS-Max"
   ],
   [
    "Location de carotteuse",
    "sur bâti ou portative, avec couronnes diamant"
   ],
   [
    "Location de scie à sol",
    "thermique ou électrique"
   ],
   [
    "Location de découpeuse thermique",
    "disqueuse de chantier"
   ],
   [
    "Location de scie sur table de maçon",
    "scie à matériaux / briques / parpaings"
   ],
   [
    "Location de rainureuse à béton",
    "pour saignées électriques et plomberie"
   ],
   [
    "Location de goulotte d’évacuation de gravats",
    ""
   ]
  ]
 },
 {
  "n": 9,
  "title": "Énergie, air comprimé et éclairage",
  "items": [
   [
    "Location de groupe électrogène",
    "insonorisé ou ouvert, de 3 kVA à plus de 1 000 kVA"
   ],
   [
    "Location de compresseur d’air de chantier",
    "tractable sur remorque ou portable"
   ],
   [
    "Location de mât d’éclairage autonome",
    "sur remorque avec groupe intégré"
   ],
   [
    "Location de projecteur LED de chantier sur trépied",
    ""
   ],
   [
    "Location de coffret électrique de chantier",
    "armoire de distribution et enrouleurs industriels"
   ]
  ]
 },
 {
  "n": 10,
  "title": "Pompage et traitement de l’eau",
  "items": [
   [
    "Location de motopompe thermique",
    "eaux claires ou eaux chargées"
   ],
   [
    "Location de pompe électrique submersible",
    "vide-cave"
   ],
   [
    "Location de tuyaux d’aspiration et de refoulement",
    ""
   ]
  ]
 },
 {
  "n": 11,
  "title": "Topographie, mesure et contrôle",
  "items": [
   [
    "Location de station totale / théodolite",
    ""
   ],
   [
    "Location de niveau optique de chantier",
    "avec mire et trépied"
   ],
   [
    "Location de niveau laser rotatif",
    "intérieur / extérieur"
   ],
   [
    "Location de laser croix / laser lignes",
    ""
   ],
   [
    "Location de télémètre laser",
    ""
   ],
   [
    "Location de détecteur de réseaux enterrés et de métaux",
    "scanner mural"
   ],
   [
    "Location de scléromètre",
    "test de dureté du béton"
   ],
   [
    "Location d’humidimètre",
    "test d’humidité des dalles et murs"
   ]
  ]
 },
 {
  "n": 12,
  "title": "Plomberie, électricité et CVC (climatisation, ventilation, chauffage)",
  "items": [
   [
    "Location de poste à souder",
    "à l’arc, MIG/MAG, TIG, chalumeau oxyacétylénique"
   ],
   [
    "Location de sertisseuse électro-hydraulique",
    "pour tubes PER, multicouche, cuivre"
   ],
   [
    "Location de fileteuse électrique",
    "pour tubes acier"
   ],
   [
    "Location de cintreuse hydraulique ou électrique",
    ""
   ],
   [
    "Location de pompe d’épreuve",
    "test d’étanchéité des canalisations"
   ],
   [
    "Location de caméra d’inspection de canalisations",
    ""
   ],
   [
    "Location de déboucheur électrique de canalisation",
    ""
   ],
   [
    "Location d’aiguille tire-fil sur dévidoir",
    "longue portée"
   ],
   [
    "Location de pince à sertir hydraulique",
    "pour cosses de gros câbles"
   ]
  ]
 },
 {
  "n": 13,
  "title": "Finitions, menuiserie et nettoyage",
  "items": [
   [
    "Location de nettoyeur haute pression",
    "eau froide ou eau chaude"
   ],
   [
    "Location d’aspirateur industriel eau et poussière",
    "classe M ou H avec décolmatage"
   ],
   [
    "Location de ponceuse girafe",
    "pour murs et plafonds en plâtre"
   ],
   [
    "Location de ponceuse à parquet",
    "à bande et bordureuse"
   ],
   [
    "Location de pistolet à peinture Airless",
    "station de peinture"
   ],
   [
    "Location de scie circulaire / scie à onglet radiale / scie sabre",
    ""
   ],
   [
    "Location de rabot électrique / défonceuse",
    ""
   ],
   [
    "Location de cloueur à gaz ou pneumatique",
    "charpente et béton"
   ],
   [
    "Location de déshumidificateur de chantier",
    "accélérateur de séchage"
   ]
  ]
 },
 {
  "n": 14,
  "title": "Base-vie et sécurité de chantier",
  "items": [
   [
    "Location de bungalow de chantier",
    "bureau, vestiaire, réfectoire"
   ],
   [
    "Location de conteneur maritime de stockage",
    "20 pieds ou 40 pieds"
   ],
   [
    "Location de sanitaire chimique autonome",
    "WC de chantier"
   ],
   [
    "Location de clôtures mobiles de chantier",
    "barrières mobiles et plots béton"
   ],
   [
    "Location de feux tricolores de chantier et panneaux de signalisation temporaire",
    ""
   ],
   [
    "Location de ligne de vie temporaire et harnais antichute",
    ""
   ]
  ]
 }
];
