import templateHero from '@/assets/ecaci-template-hero.jpg';
import logoAsset from '@/assets/encaci-logo-official.png';
const logo = { url: logoAsset };
import study from '@/assets/ecaci-study.jpg';
import structure from '@/assets/ecaci-structure.jpg';
import interior from '@/assets/ecaci-interior.jpg';
import technical from '@/assets/ecaci-technical.jpg';
import extVrdServiceAsset from '@/assets/exterieur-vrd-service.png';
import servicesCompServiceAsset from '@/assets/services-complementaires-service.png';
const extVrdService = { url: extVrdServiceAsset };
const servicesCompService = { url: servicesCompServiceAsset };
import charpenterieSpecialty from '@/assets/charpenterie-specialty.jpg';
import electriciteSpecialty from '@/assets/electricite-specialty.jpg';
import plomberieSpecialty from '@/assets/plomberie-specialty.jpg';
import menuiserieSpecialty from '@/assets/menuiserie-specialty.webp';
import etancheiteSpecialty from '@/assets/etancheite-specialty.jpg';
import vitrerieSpecialty from '@/assets/vitrerie-specialty.jpg';
import plaquisterieSpecialty from '@/assets/plaquisterie-specialty.jpg';
import carrelageSpecialty from '@/assets/carrelage-specialty.jpg';
import platrerieSpecialty from '@/assets/platrerie-specialty.png';
import ferraillageSpecialty from '@/assets/ferraillage-specialty.jpg';
import maconnerieSpecialty from '@/assets/maconnerie-specialty.jpg';
import ferronnerieSpecialty from '@/assets/ferronnerie-specialty.png';
import peintureSpecialty from '@/assets/peinture-specialty.png';
import coffreurBoiseurSpecialty from '@/assets/coffreur-boiseur-specialty.jpg';
import { newSpecialtyList } from './new-specialties';

export const images = { hero: templateHero, logo: logo.url, about: interior };
const originalServices: [SiteService, SiteService, SiteService, SiteService, SiteService] = [
  {
    title: 'Études et préparation', number: '01', id: 'etudes-et-preparation', image: study,
    intro: 'Sécuriser votre projet dès sa conception.',
    description: 'Avant le démarrage du chantier, nous transformons votre besoin en un projet défini et réalisable. Plans architecturaux, étude de structure et préparation du dossier de permis de construire permettent d’anticiper les contraintes du terrain, de préciser les choix techniques et de préparer chaque étape des travaux.',
    items: [
      { id: 'conception-architecturale', title: 'Conception architecturale', detail: 'Élaboration des plans 2D et 3D et optimisation des espaces par nos architectes.', image: study, scope: ['Analyse du programme et des contraintes du site', 'Plans d’esquisse, d’avant-projet et d’exécution', 'Modélisation 3D et optimisation fonctionnelle des espaces'] },
      { id: 'etude-structure-beton-arme', title: 'Étude de structure (béton armé)', detail: 'Dimensionnement des ouvrages en béton armé par nos ingénieurs structure.', image: study, scope: ['Descente de charges et notes de calcul', 'Dimensionnement des fondations et éléments porteurs', 'Plans de coffrage et de ferraillage exploitables sur chantier'] },
      { id: 'permis-de-construire', title: 'Obtention du permis de construire', detail: 'Constitution et suivi du dossier auprès des administrations compétentes.', image: interior, scope: ['Vérification de la conformité du projet', 'Préparation des pièces graphiques et administratives', 'Dépôt et suivi du dossier jusqu’à son instruction'] },
    ],
  },
  {
    title: 'Le gros œuvre', number: '02', id: 'gros-oeuvre', image: structure,
    intro: 'Une structure solide et durable.',
    description: 'Du terrassement à la couverture, le gros œuvre donne sa forme et sa stabilité au bâtiment. Nous coordonnons les fondations, le soubassement, le dallage, l’élévation des murs, la charpente et les menuiseries extérieures en tenant compte des plans d’exécution et des caractéristiques du site.',
    items: [
      { id: 'terrassement', title: 'Aménagement du terrain (terrassement)', detail: 'Débroussaillage, dessouchage, nivellement et exécution des fouilles.', image: structure, scope: ['Préparation et nettoyage de l’emprise', 'Décapage, déblai, remblai et nivellement', 'Ouverture des fouilles selon les plans d’exécution'] },
      { id: 'fondations', title: 'Fondations', detail: 'Béton de propreté, mise en place des armatures et coulage des semelles.', image: structure, scope: ['Implantation précise des axes de l’ouvrage', 'Ferraillage et coffrage suivant l’étude structure', 'Coulage et contrôle du béton des fondations'] },
      { id: 'soubassement-et-dallage', title: 'Soubassement et dallage', detail: 'Maçonnerie de soubassement, remblai compacté, film anti-humidité et dallage.', image: structure, scope: ['Réalisation des murs de soubassement', 'Remblaiement par couches et compactage contrôlé', 'Protection contre l’humidité et coulage du dallage'] },
      { id: 'elevation-des-murs', title: 'Élévation des murs (maçonnerie)', detail: 'Élévation des murs, poteaux, poutres et dalles d’étage.', image: structure, scope: ['Maçonnerie de remplissage conforme aux plans', 'Réalisation des poteaux, poutres et chaînages', 'Contrôle permanent des niveaux, aplombs et dimensions'] },
      { id: 'charpente-et-couverture', title: 'Charpente et couverture', detail: 'Charpente bois ou métallique, couverture en tôles, tuiles ou toiture-terrasse étanchée.', image: structure, scope: ['Étude et montage de la structure porteuse', 'Pose de la couverture et de ses accessoires', 'Traitement de l’étanchéité et évacuation des eaux pluviales'] },
      { id: 'menuiserie-exterieure', title: 'Menuiserie extérieure', detail: 'Fourniture et pose de portes, fenêtres et baies vitrées en aluminium, PVC ou bois.', image: interior, scope: ['Prise de mesures et fabrication sur mesure', 'Pose de portes, fenêtres et baies vitrées', 'Réglage des ouvrants et contrôle de l’étanchéité'] },
    ],
  },
  {
    title: 'Le second œuvre', number: '03', id: 'second-oeuvre', image: technical,
    intro: 'Des installations techniques fiables.',
    description: 'Le second œuvre rend les espaces fonctionnels et adaptés à leurs futurs usages. Nous intervenons sur la distribution intérieure, la plomberie, l’électricité ainsi que la climatisation et la ventilation, avec une attention particulière aux interfaces entre les différents réseaux et aux finitions à venir.',
    items: [
      { id: 'cloisonnement', title: 'Distribution intérieure (cloisonnement)', detail: 'Cloisons en maçonnerie ou en plaques de plâtre.', image: technical, scope: ['Traçage des distributions selon les plans', 'Montage de cloisons maçonnées ou légères', 'Traitement acoustique et préparation des supports'] },
      { id: 'plomberie', title: 'Plomberie', detail: 'Réseaux d’alimentation en eau, d’évacuation des eaux usées et équipements sanitaires.', image: structure, scope: ['Distribution d’eau froide et d’eau chaude', 'Réseaux d’évacuation et traitement des pentes', 'Essais d’étanchéité avant pose des équipements'] },
      { id: 'electricite', title: 'Électricité', detail: 'Installation électrique complète aux normes, du réseau de gaines au tableau de distribution.', image: study, scope: ['Étude et implantation des circuits', 'Pose des gaines, câbles et tableaux de protection', 'Contrôle des installations avant mise en service'] },
      { id: 'climatisation-et-ventilation', title: 'Climatisation et ventilation (CVC)', detail: 'Pré-installation des liaisons frigorifiques et des évacuations de condensats.', image: interior, scope: ['Dimensionnement selon les volumes à traiter', 'Pré-installation des réseaux et évacuations', 'Pose, réglage et essais des équipements'] },
    ],
  },
  {
    title: 'Les finitions', number: '04', id: 'finitions', image: interior,
    intro: 'Une exécution soignée, jusqu’au moindre détail.',
    description: 'Les finitions donnent au bâtiment son aspect final et contribuent au confort quotidien. Enduits, revêtements, peinture, appareillage et menuiseries intérieures sont pensés ensemble pour assurer la cohérence des matériaux, la qualité des raccords et la bonne utilisation des espaces.',
    items: [
      { id: 'crepissage-et-enduits', title: 'Crépissage et enduits', detail: 'Enduits intérieurs et extérieurs au mortier de ciment ou au plâtre.', image: interior, scope: ['Préparation et nettoyage des supports', 'Application régulière des enduits intérieurs et extérieurs', 'Dressage des surfaces avant revêtement ou peinture'] },
      { id: 'revetements-sols-et-murs', title: 'Revêtements des sols et murs', detail: 'Pose de carrelage, marbre, parquet et faïence.', image: interior, scope: ['Calepinage et préparation des supports', 'Pose précise des revêtements sélectionnés', 'Traitement des joints, plinthes et points singuliers'] },
      { id: 'peinture', title: 'Peinture', detail: 'Travaux de peinture intérieure et extérieure, de l’impression à la finition décorative.', image: structure, scope: ['Préparation, rebouchage et ponçage des surfaces', 'Application des couches d’impression et de finition', 'Contrôle des teintes et de l’uniformité du rendu'] },
      { id: 'appareillage-final', title: 'Appareillage final', detail: 'Pose de l’appareillage électrique et des équipements sanitaires.', image: study, scope: ['Pose des prises, interrupteurs et luminaires', 'Installation des sanitaires et robinetteries', 'Essais fonctionnels et réglages de fin de chantier'] },
      { id: 'menuiserie-interieure', title: 'Menuiserie intérieure', detail: 'Pose des portes intérieures, placards et garde-corps.', image: interior, scope: ['Fabrication ou sélection des ouvrages', 'Pose soignée des portes, placards et garde-corps', 'Réglage des quincailleries et contrôle des finitions'] },
    ],
  },
  {
    title: 'Aménagement et décoration', number: '05', id: 'amenagement-et-decoration', image: study,
    intro: 'Un ouvrage livré clés en main.',
    description: 'L’aménagement prolonge la construction jusque dans les usages du quotidien. Nous étudions l’agencement des cuisines et dressings, l’organisation et la décoration des espaces intérieurs, les abords extérieurs et le mobilier afin de créer un ensemble cohérent avec votre projet.',
    items: [
      { id: 'cuisine-et-dressing', title: 'Agencement de cuisine et dressing', detail: 'Conception, fabrication et installation sur mesure de cuisines, plans de travail et rangements.', image: interior, scope: ['Étude des usages et relevé précis des dimensions', 'Conception des rangements et choix des matériaux', 'Fabrication, pose et réglage des équipements'] },
      { id: 'amenagement-interieur', title: 'Aménagement intérieur (décoration)', detail: 'Faux-plafonds, habillages muraux et décoration conçus par nos architectes d’intérieur.', image: study, scope: ['Définition d’une identité esthétique cohérente', 'Conception des faux-plafonds et habillages', 'Coordination des matières, couleurs et éclairages'] },
      { id: 'amenagement-exterieur', title: 'Aménagement extérieur (paysagisme)', detail: 'Pavage, espaces verts, clôtures, portails et éclairage extérieur.', image: structure, scope: ['Organisation des circulations et espaces de détente', 'Réalisation des revêtements, clôtures et portails', 'Mise en valeur paysagère et éclairage extérieur'] },
      { id: 'ameublement-et-decoration-finale', title: 'Ameublement et décoration finale', detail: 'Sélection et installation du mobilier, des textiles et des luminaires.', image: interior, scope: ['Sélection d’un mobilier adapté aux volumes', 'Coordination des textiles, luminaires et accessoires', 'Installation finale et mise en scène des espaces'] },
    ],
  },
];

// The catalogue follows the six activity families supplied by ENCACI. Existing
// offering IDs stay stable; only offerings moved between families get a new parent.
type Offering = { id: string; title: string; detail: string; image: string; scope: string[] };
type ExtraOffering = Offering;
type SiteService = { id: string; number: string; title: string; image: string; intro: string; description: string; items: Offering[] };
const offering = (id: string, title: string, detail: string, image: string, scope: string[]): ExtraOffering => ({ id, title, detail, image, scope });

const studies: ExtraOffering[] = [
  offering('leve-topographique-et-bornage', 'Levé topographique et bornage', 'Relevés du terrain et repérage des limites de la parcelle pour préparer l’implantation.', study, ['Relevé des niveaux et caractéristiques du terrain', 'Repérage des limites et points de référence', 'Plan topographique utile aux études et à l’implantation']),
  offering('etude-de-sol-geotechnique', 'Étude de sol (géotechnique)', 'Analyse des caractéristiques du sol pour orienter le choix des fondations.', structure, ['Reconnaissance du terrain et des couches de sol', 'Analyse de la portance et des contraintes géotechniques', 'Préconisations pour le dimensionnement des fondations']),
  offering('plans-techniques', 'Plans techniques (électricité, plomberie, CVC)', 'Préparation des plans de réseaux et d’équipements avant les travaux.', technical, ['Implantation des circuits électriques et des points d’eau', 'Étude des réseaux de plomberie et de ventilation', 'Coordination des plans techniques avec l’architecture']),
  offering('metre-et-devis', 'Métré, devis quantitatif et estimatif', 'Évaluation des quantités de travaux et estimation du budget selon les plans.', study, ['Décomposition des ouvrages en postes de travaux', 'Calcul des quantités à partir des plans', 'Établissement d’un estimatif adapté au périmètre du projet']),
  offering('maitrise-oeuvre-et-suivi', 'Maîtrise d’œuvre et suivi de chantier', 'Organisation et suivi des interventions jusqu’à la réception des travaux.', study, ['Planification des phases et coordination des intervenants', 'Suivi de l’avancement et des points techniques', 'Vérification de la conformité des travaux aux plans']),
  offering('coordination-securite', 'Coordination sécurité sur chantier', 'Préparation des mesures de santé et de sécurité adaptées aux travaux.', structure, ['Identification des risques liés aux interventions', 'Organisation des accès et des zones de travail', 'Suivi des mesures de prévention sur le chantier']),
  offering('demarches-administratives', 'Démarches administratives (titre foncier, ACD, raccordements)', 'Accompagnement dans la constitution des dossiers liés au projet et aux raccordements.', study, ['Identification des pièces nécessaires selon le projet', 'Préparation des démarches foncières et administratives', 'Suivi des demandes de raccordement aux réseaux']),
];

const structureExtras: ExtraOffering[] = [
  offering('installation-de-chantier', 'Installation de chantier et clôture provisoire', 'Mise en place des accès, zones de travail et protections avant le démarrage.', structure, ['Organisation des accès et des circulations', 'Installation des zones de stockage et de travail', 'Pose de la clôture provisoire et des protections']),
  offering('demolition-et-debroussaillage', 'Démolition et débroussaillage', 'Libération et préparation du terrain selon les contraintes de l’existant.', structure, ['Reconnaissance des ouvrages et de la végétation', 'Dépose ou démolition des éléments concernés', 'Évacuation des déblais et préparation de l’emprise']),
  offering('ossature-beton-arme', 'Poteaux, poutres et chaînages (ossature béton armé)', 'Réalisation des éléments porteurs conformément aux plans de structure.', structure, ['Implantation et coffrage des éléments porteurs', 'Pose des armatures suivant les plans de ferraillage', 'Coulage du béton et contrôle des niveaux']),
  offering('planchers-et-escaliers', 'Planchers et escaliers béton', 'Construction des dalles, planchers à hourdis et escaliers en béton.', structure, ['Préparation des supports, coffrages et étaiements', 'Pose des armatures ou des hourdis selon les plans', 'Coulage et contrôle des dimensions et niveaux']),
  offering('etancheite', 'Étanchéité (toiture-terrasse, fondations)', 'Protection des ouvrages enterrés et des toitures-terrasses contre les infiltrations.', structure, ['Préparation des supports et traitement des points sensibles', 'Application des systèmes d’étanchéité adaptés', 'Contrôle des relevés et de l’évacuation des eaux']),
  offering('assainissement', 'Assainissement (fosse septique, puisard, drainage, caniveaux)', 'Mise en place des ouvrages d’évacuation et de gestion des eaux.', structure, ['Étude des écoulements et des contraintes du terrain', 'Réalisation des fosses, puisards et caniveaux', 'Pose des drains et raccordement des évacuations']),
  offering('citerne-forage-chateau-eau', 'Citerne, forage et château d’eau', 'Solutions de stockage et d’alimentation en eau selon les besoins du site.', structure, ['Étude de l’alimentation et des besoins en eau', 'Implantation des ouvrages de captage ou de stockage', 'Installation des équipements et raccordements nécessaires']),
];

const technicalExtras: ExtraOffering[] = [
  offering('cloisons-et-faux-plafonds', 'Cloisons et faux plafonds', 'Création des séparations et plafonds en briques ou plaques de plâtre.', technical, ['Traçage des implantations intérieures', 'Montage des cloisons et des ossatures', 'Pose des plaques et préparation des finitions']),
  offering('courant-faible', 'Courant faible (réseau, interphone, vidéosurveillance, alarme)', 'Installation des réseaux de communication et équipements de sûreté.', technical, ['Préparation des chemins de câbles et des prises réseau', 'Pose des équipements d’interphonie et de surveillance', 'Raccordement et essais des systèmes']),
  offering('securite-incendie', 'Sécurité incendie', 'Intégration des équipements de détection et de protection incendie adaptés au bâtiment.', technical, ['Étude des besoins selon les usages des espaces', 'Implantation des détecteurs et équipements de sécurité', 'Essais et vérification du fonctionnement']),
  offering('energie-solaire-et-secours', 'Énergie solaire, onduleurs et groupe électrogène', 'Étude et mise en place de solutions de production et de secours électrique.', technical, ['Évaluation des besoins et des puissances', 'Installation des équipements de production ou de secours', 'Raccordement, protections et essais de fonctionnement']),
  offering('chauffe-eau-solaire', 'Chauffe-eau solaire', 'Intégration d’une solution de production d’eau chaude par énergie solaire.', technical, ['Étude des besoins en eau chaude', 'Positionnement des capteurs et du ballon', 'Raccordement hydraulique et mise en service']),
  offering('ascenseur', 'Ascenseur (pour les immeubles)', 'Préparation et coordination de l’installation d’un ascenseur dans un immeuble.', technical, ['Étude de la gaine et des accès aux niveaux', 'Coordination des réservations et alimentations', 'Installation et essais des équipements']),
  offering('ferronnerie-serrurerie', 'Ferronnerie, serrurerie, garde-corps et portails', 'Fabrication et pose d’ouvrages métalliques, y compris les portails motorisés.', structure, ['Relevé des dimensions et choix des ouvrages', 'Fabrication et pose des garde-corps et portails', 'Réglage des fermetures et des motorisations prévues']),
  offering('vitrerie-et-aluminium', 'Vitrerie et aluminium', 'Pose d’ouvrages vitrés et de profilés aluminium adaptés aux ouvertures.', interior, ['Relevé des ouvertures et choix des vitrages', 'Fabrication et installation des ensembles aluminium', 'Contrôle des joints, ouvrants et finitions']),
];

const finishingExtras: ExtraOffering[] = [
  offering('chape-et-ragreage', 'Chape et ragréage', 'Préparation des sols pour recevoir les revêtements définitifs.', interior, ['Contrôle des niveaux et de l’état du support', 'Réalisation de la chape ou du ragréage', 'Vérification de la planéité avant la pose']),
  offering('nettoyage-fin-de-chantier', 'Nettoyage de fin de chantier', 'Remise en propreté des espaces après les interventions.', interior, ['Évacuation des résidus et protections de chantier', 'Nettoyage des sols, vitrages et surfaces', 'Préparation des pièces pour la visite de réception']),
  offering('reception-et-livraison', 'Réception des travaux et livraison', 'Visite de contrôle et remise de l’ouvrage au terme du chantier.', interior, ['Visite des espaces et vérification des prestations', 'Identification et suivi des éventuelles réserves', 'Remise des espaces et des documents disponibles']),
];

const exteriorExtras: ExtraOffering[] = [
  offering('voirie-et-reseaux-divers', 'Voirie et réseaux divers (VRD), parking et pavage', 'Aménagement des accès, stationnements et réseaux extérieurs.', structure, ['Préparation des plateformes et circulations', 'Pose des réseaux et ouvrages de surface', 'Réalisation des parkings, pavages et finitions']),
  offering('cloture-et-portail', 'Clôture définitive et portail', 'Délimitation et sécurisation de la propriété avec des accès adaptés.', structure, ['Implantation et réalisation des fondations de clôture', 'Élévation de la clôture et des piliers', 'Pose et réglage du portail']),
  offering('piscine', 'Piscine', 'Étude et construction d’un bassin adapté à la parcelle et à ses usages.', structure, ['Étude de l’implantation et des dimensions', 'Réalisation du bassin et de son étanchéité', 'Installation des réseaux, filtration et abords']),
  offering('eclairage-exterieur', 'Éclairage extérieur', 'Mise en lumière des accès, façades et espaces paysagers.', technical, ['Définition des zones à éclairer', 'Pose des réseaux et luminaires extérieurs', 'Réglage et essais des installations']),
];

const complementary: ExtraOffering[] = [
  offering('renovation-et-rehabilitation', 'Rénovation et réhabilitation', 'Remise en état et adaptation de bâtiments existants à de nouveaux usages.', interior, ['Diagnostic de l’existant et définition des travaux', 'Reprise des éléments dégradés ou inadaptés', 'Coordination des interventions et des finitions']),
  offering('extension-et-surelevation', 'Extension et surélévation', 'Étude et réalisation d’espaces supplémentaires sur un bâtiment existant.', structure, ['Analyse de la structure et des possibilités du site', 'Conception des nouveaux volumes et raccords', 'Réalisation de l’extension ou de la surélévation']),
  offering('expertise-et-diagnostic', 'Expertise et diagnostic de bâtiment', 'Évaluation de l’état d’un bâtiment avant travaux ou réhabilitation.', study, ['Inspection visuelle des ouvrages et désordres', 'Identification des points nécessitant une étude', 'Proposition de pistes d’intervention adaptées']),
  offering('entretien-et-maintenance', 'Entretien et maintenance', 'Interventions planifiées ou ponctuelles pour préserver les ouvrages et équipements.', technical, ['Examen des installations et points d’usure', 'Travaux d’entretien et réparations ciblées', 'Suivi des interventions réalisées']),
  offering('gestion-immobiliere', 'Gestion immobilière', 'Accompagnement dans le suivi technique et l’entretien des biens immobiliers.', interior, ['État des lieux techniques des biens', 'Planification des interventions nécessaires', 'Suivi des travaux d’entretien et de remise en état']),
  offering('fourniture-de-materiaux', 'Fourniture de matériaux', 'Recherche et approvisionnement en matériaux adaptés aux travaux.', structure, ['Identification des besoins et spécifications', 'Sélection des matériaux selon le projet', 'Organisation de l’approvisionnement du chantier']),
  offering('location-engins', 'Location d’engins', 'Mise à disposition d’engins adaptés aux opérations de chantier.', structure, ['Identification des besoins en matériel', 'Choix des engins selon les travaux et accès', 'Organisation de la mise à disposition']),
];

const byId = (group: number, id: string) => originalServices[group]?.items.find(item => item.id === id);
const pick = (group: number, ids: string[]) => ids.map(id => byId(group, id)).filter((item): item is Offering => Boolean(item));

export const services: SiteService[] = [
  { ...originalServices[0], description: 'Plans architecturaux, études techniques, relevés de terrain, estimation et démarches : ENCACI prépare les décisions nécessaires avant le début des travaux et accompagne le suivi du chantier.', items: [...pick(0, ['conception-architecturale', 'etude-structure-beton-arme', 'permis-de-construire']), ...studies] },
  { ...originalServices[1], description: 'Du chantier préparatoire à l’assainissement, nous réalisons les ouvrages qui portent, protègent et structurent le bâtiment : terrassement, fondations, ossature, maçonnerie, planchers et couverture.', items: [...structureExtras.slice(0, 1), ...pick(1, ['terrassement']), ...structureExtras.slice(1, 2), ...pick(1, ['fondations', 'soubassement-et-dallage']), ...structureExtras.slice(2, 4), ...pick(1, ['elevation-des-murs']), ...structureExtras.slice(4, 5), ...pick(1, ['charpente-et-couverture']), ...structureExtras.slice(5), ...pick(1, ['menuiserie-exterieure'])] },
  { ...originalServices[2], description: 'Distribution intérieure, plomberie, électricité, climatisation et équipements spécialisés rendent le bâtiment fonctionnel. Nous préparons les réseaux et coordonnons les installations selon les besoins du projet.', items: [...pick(2, ['cloisonnement']), ...technicalExtras.slice(0, 1), ...pick(2, ['plomberie', 'electricite', 'climatisation-et-ventilation']), ...technicalExtras.slice(1)] },
  { ...originalServices[3], description: 'Des supports aux derniers réglages, les finitions donnent leur qualité d’usage aux espaces : enduits, sols, peinture, menuiseries, agencements, décoration et réception des travaux.', items: [...pick(3, ['crepissage-et-enduits']), ...finishingExtras.slice(0, 1), ...pick(3, ['revetements-sols-et-murs', 'peinture', 'appareillage-final', 'menuiserie-interieure']), ...pick(4, ['cuisine-et-dressing', 'amenagement-interieur', 'ameublement-et-decoration-finale']), ...finishingExtras.slice(1)] },
  { title: 'Extérieur et VRD', number: '05', id: 'exterieur-et-vrd', image: extVrdService.url, intro: 'Des abords fonctionnels, accueillants et durables.', description: 'Nous aménageons les espaces extérieurs du bâtiment : accès et réseaux, pavage, clôture, piscine, éclairage et paysage, en tenant compte de la configuration du terrain.', items: [...pick(4, ['amenagement-exterieur']), ...exteriorExtras] },
  { title: 'Services complémentaires', number: '06', id: 'services-complementaires', image: servicesCompService.url, intro: 'Des réponses adaptées aux bâtiments existants et aux besoins du chantier.', description: 'Rénovation, extension, diagnostic, entretien et accompagnement technique complètent nos interventions en construction et aménagement. Chaque demande est étudiée selon la situation de l’ouvrage.', items: complementary },
];
export const serviceCount = services.reduce((total, service) => total + service.items.length, 0);

export const serviceInsights: Record<string, string> = {
  'conception-architecturale': 'La conception commence par l’analyse de vos besoins, de la configuration du terrain et des usages attendus. Les plans permettent de visualiser les circulations, les volumes et l’implantation du bâtiment avant de préciser les choix constructifs.',
  'etude-structure-beton-arme': 'L’étude structurelle traduit le projet architectural en éléments porteurs dimensionnés. Elle prend en compte les charges et les caractéristiques de l’ouvrage pour préparer des plans de coffrage et de ferraillage destinés à l’exécution.',
  'permis-de-construire': 'Le dossier de permis rassemble les documents graphiques et administratifs nécessaires à l’instruction du projet. Sa préparation s’appuie sur les caractéristiques du terrain et sur les règles applicables à l’emplacement du bâtiment.',
  'terrassement': 'La préparation du terrain crée les conditions nécessaires à l’implantation de l’ouvrage. Le décapage, le nivellement et les fouilles sont organisés selon la topographie du site et les indications des plans.',
  'fondations': 'Les fondations transmettent les charges du bâtiment au sol. Leur mise en œuvre suit les dimensions et dispositions prévues dans l’étude de structure, depuis l’implantation jusqu’au coulage du béton.',
  'soubassement-et-dallage': 'Le soubassement fait la liaison entre les fondations et les niveaux habitables. Le remblaiement, le compactage, la protection contre l’humidité et le dallage préparent une base stable pour la suite du chantier.',
  'elevation-des-murs': 'L’élévation définit la structure et les volumes du bâtiment. Les murs, poteaux, poutres et chaînages sont réalisés en suivant les plans, avec un contrôle des alignements et des niveaux à chaque étape.',
  'charpente-et-couverture': 'La charpente et la couverture protègent le bâtiment des intempéries. Le choix du système de toiture, des matériaux et des évacuations d’eau s’adapte à la conception de l’ouvrage.',
  'menuiserie-exterieure': 'Les ouvertures participent à la lumière, à la ventilation et à la protection des pièces. Leur fabrication et leur pose tiennent compte des dimensions relevées sur place, des modes d’ouverture et des raccords avec la façade.',
  'cloisonnement': 'Le cloisonnement organise les pièces selon les usages prévus. Le tracé et le type de cloison sont choisis en fonction du plan intérieur, des réseaux à intégrer et des besoins de séparation des espaces.',
  'plomberie': 'La plomberie relie les points d’eau aux réseaux d’alimentation et d’évacuation. Le passage des canalisations est coordonné avec l’agencement des pièces et vérifié avant la fermeture des ouvrages.',
  'electricite': 'L’installation électrique est préparée à partir des besoins de chaque espace : éclairage, prises et équipements. L’implantation des circuits et du tableau est coordonnée avec les autres interventions du second œuvre.',
  'climatisation-et-ventilation': 'Le confort thermique dépend des volumes, des usages et de la circulation de l’air. Les emplacements des équipements et le parcours des liaisons sont anticipés pour faciliter la pose et l’entretien.',
  'crepissage-et-enduits': 'Les enduits régularisent et protègent les supports avant les finitions. La préparation des surfaces et l’application sont adaptées aux murs intérieurs ou extérieurs et au revêtement prévu ensuite.',
  'revetements-sols-et-murs': 'Les revêtements sont sélectionnés selon l’usage des pièces, les contraintes d’entretien et le rendu souhaité. La préparation des supports, le calepinage et les joints influencent la qualité du résultat final.',
  'peinture': 'La peinture donne leur finition aux surfaces intérieures et extérieures. Un support correctement préparé, une sélection cohérente des teintes et une application régulière contribuent à l’harmonie des espaces.',
  'appareillage-final': 'L’appareillage final rend les installations utilisables au quotidien. La pose des prises, interrupteurs, luminaires et équipements sanitaires intervient après les principaux travaux de finition, avec des essais de fonctionnement.',
  'menuiserie-interieure': 'Les portes, placards et garde-corps complètent l’agencement intérieur. Leurs dimensions, leur implantation et leurs finitions sont définies en lien avec les circulations et les matériaux du projet.',
  'cuisine-et-dressing': 'Une cuisine ou un dressing sur mesure commence par l’analyse des habitudes et des rangements nécessaires. Les mesures, le choix des matériaux et l’implantation des équipements guident la fabrication et la pose.',
  'amenagement-interieur': 'L’aménagement intérieur associe volumes, éclairage, matières et rangements pour répondre aux usages des occupants. Faux-plafonds et habillages sont pensés avec les contraintes techniques du bâtiment.',
  'amenagement-exterieur': 'Les abords prolongent les espaces de vie et organisent l’accès au bâtiment. Circulations, pavage, végétation, clôtures et éclairage sont étudiés selon la configuration de la parcelle.',
  'ameublement-et-decoration-finale': 'Le mobilier et les éléments décoratifs achèvent l’identité des lieux. Leur choix tient compte des proportions des pièces, des usages, des matériaux déjà installés et de l’ambiance recherchée.',
};
export const projects = [
  { title: 'Camps sécurisés de Bouna', detail: 'Construction de camps sécurisés, centres de transfèrement et magasins à Bouna', client: 'Ministère de la Défense', image: structure, category: 'Équipement public' },
  { title: 'Tour Akwaba', detail: 'Maçonnerie, escaliers préfabriqués, cloisonnement et faux plafonds d’une tour R+16 à Marcory', client: 'PN CI', image: structure, category: 'Bâtiment' },
  { title: 'Immeuble B5', detail: 'Construction tous corps d’état d’un immeuble R+6 de bureaux administratifs à Cocody', client: 'Particulier', image: study, category: 'Bâtiment' },
  { title: 'Immeuble Mina', detail: 'Construction tous corps d’état d’un immeuble R+2 avec sous-sol à Cocody', client: 'Particulier', image: interior, category: 'Résidentiel' },
  { title: 'Immeuble Alma', detail: 'Construction tous corps d’état d’un immeuble R+7 à Cocody', client: 'Particulier', image: structure, category: 'Résidentiel' },
  { title: 'Immeuble Cube', detail: 'Construction tous corps d’état d’un immeuble R+5 à Cocody', client: 'Particulier', image: interior, category: 'Résidentiel' },
];
export const offices = [
  { country: 'Côte d’Ivoire', city: 'Abidjan', address: 'Angré Star 14, Abidjan', phones: [{ label: '07 57 59 68 05', href: '+2250757596805' }], email: 'contact@encaci.ci' },
];

export type Specialty = { id: string; number: string; title: string; role: string; metaTitle: string; image: string; summary: string; description: string; scope: string[] };
const specialty = (number: string, id: string, title: string, role: string, metaTitle: string, image: string, summary: string, description: string, scope: string[]): Specialty => ({ number, id, title, role, metaTitle, image, summary, description, scope });

export const specialties: Specialty[] = [
  specialty('01', 'charpenterie', 'Charpenterie (bois et métallique)', 'Charpentier bois / Charpentier métallique', 'Charpenterie & Charpentier à Abidjan, Côte d’Ivoire', charpenterieSpecialty,
    'Les ouvrages porteurs de toiture et les structures spécifiques en bois ou en métal.',
    'Nos charpentiers bois et métalliques conçoivent et montent les ossatures qui portent la couverture du bâtiment. Le choix du matériau, du type de ferme et des assemblages dépend de la portée, des charges prévues et de l’usage des espaces couverts.',
    ['Étude de la structure et choix du système porteur', 'Taille, assemblage et montage de la charpente', 'Contrôle des niveaux, aplombs et fixations avant couverture']),
  specialty('02', 'electricite-du-batiment', 'Électricité en bâtiment', 'Électricien du bâtiment', 'Électricien Bâtiment à Abidjan, Côte d’Ivoire', electriciteSpecialty,
    'La conception et la pose des réseaux électriques, du tableau de distribution aux points d’usage.',
    'Nos électriciens du bâtiment implantent les circuits, posent les gaines et câblages et installent les tableaux de protection. Chaque installation est pensée selon les usages des pièces et vérifiée avant sa mise en service.',
    ['Étude et implantation des circuits électriques', 'Pose des gaines, câbles et tableaux de protection', 'Essais et contrôle de conformité de l’installation']),
  specialty('03', 'plomberie-sanitaire', 'Plomberie sanitaire', 'Plombier sanitaire', 'Plomberie & Plombier Sanitaire à Abidjan, Côte d’Ivoire', plomberieSpecialty,
    'Les réseaux d’eau et les équipements sanitaires, de l’alimentation à l’évacuation.',
    'Nos plombiers sanitaires installent les réseaux d’alimentation en eau froide et chaude ainsi que les évacuations des eaux usées. Les pentes, raccords et essais d’étanchéité précèdent la pose des équipements définitifs.',
    ['Distribution d’eau froide et d’eau chaude', 'Réseaux d’évacuation et raccordement des équipements', 'Essais d’étanchéité et de bon fonctionnement']),
  specialty('04', 'menuiserie', 'Menuiserie (bois, aluminium, PVC)', 'Menuisier (bois, aluminium, PVC)', 'Menuiserie Bois, Alu et PVC à Abidjan, Côte d’Ivoire', menuiserieSpecialty,
    'La fabrication et la pose de portes, fenêtres et aménagements sur mesure.',
    'Nos menuisiers fabriquent et posent les ouvrages en bois, aluminium ou PVC : portes, fenêtres, placards et agencements intérieurs. Les dimensions relevées sur site garantissent un ajustement précis à chaque ouverture.',
    ['Prise de mesures et fabrication sur mesure', 'Pose des ouvrages et réglage des ouvrants', 'Contrôle de l’étanchéité et des finitions']),
  specialty('05', 'etancheite', 'Étanchéité', 'Étancheur', 'Travaux d’Étanchéité et Étancheur à Abidjan, Côte d’Ivoire', etancheiteSpecialty,
    'La protection des toitures-terrasses et des ouvrages enterrés contre les infiltrations.',
    'Nos étancheurs traitent les points sensibles du bâtiment exposés à l’eau : toitures-terrasses, fondations et ouvrages enterrés. Le système appliqué est choisi selon le support, l’exposition et l’usage de la surface.',
    ['Préparation des supports et traitement des points singuliers', 'Application du système d’étanchéité adapté', 'Contrôle des relevés et de l’évacuation des eaux']),
  specialty('06', 'vitrerie-miroiterie', 'Vitrerie / Miroiterie', 'Vitrier / Miroitier', 'Vitrerie & Miroiterie à Abidjan, Côte d’Ivoire', vitrerieSpecialty,
    'La pose de vitrages, miroirs et ensembles vitrés sur mesure.',
    'Nos vitriers et miroitiers posent les vitrages des ouvertures ainsi que les miroirs et habillages en verre. Le choix du verre et des fixations tient compte des dimensions, de la sécurité et de l’usage de chaque espace.',
    ['Relevé des ouvertures et choix du vitrage', 'Découpe et pose des vitrages et miroirs', 'Contrôle des fixations et des finitions']),
  specialty('07', 'plaquisterie', 'Plaquisterie', 'Plaquiste', 'Plaquiste & Plaquisterie à Abidjan, Côte d’Ivoire', plaquisterieSpecialty,
    'Le montage de cloisons et plafonds en plaques de plâtre.',
    'Nos plaquistes montent les cloisons et faux plafonds en plaques de plâtre, du traçage des implantations à la préparation des surfaces avant peinture. L’ossature et l’isolation sont adaptées à l’usage des pièces.',
    ['Traçage des implantations et montage des ossatures', 'Pose des plaques et traitement des joints', 'Préparation des surfaces avant finition']),
  specialty('08', 'carrelage', 'Carrelage', 'Carreleur', 'Pose de Carrelage & Carreleur à Abidjan, Côte d’Ivoire', carrelageSpecialty,
    'La pose de revêtements en carrelage sur sols et murs.',
    'Nos carreleurs posent les revêtements de sols et de murs en carrelage, faïence ou grès. Le calepinage, la préparation des supports et le traitement des joints assurent la régularité et la durabilité du revêtement.',
    ['Calepinage et préparation des supports', 'Pose précise du carrelage sélectionné', 'Traitement des joints et points singuliers']),
  specialty('09', 'platrerie-faux-plafonds', 'Plâtrerie et faux-plafonds', 'Plâtrier / Faux-plafonniste', 'Plâtrerie & Artisan Plâtrier à Abidjan, Côte d’Ivoire', platrerieSpecialty,
    'Les enduits au plâtre et les plafonds suspendus pour des finitions soignées.',
    'Nos plâtriers et faux-plafonniers réalisent les enduits au plâtre et les plafonds suspendus qui préparent ou achèvent les finitions intérieures. Le choix de la technique dépend du support et du rendu recherché.',
    ['Préparation et nettoyage des supports', 'Application des enduits ou pose des faux plafonds', 'Dressage des surfaces avant peinture']),
  specialty('10', 'ferraillage', 'Ferraillage', 'Ferrailleur', 'Ferraillage & Ferrailleur à Abidjan, Côte d’Ivoire', ferraillageSpecialty,
    'La préparation et la pose des armatures des ouvrages en béton armé.',
    'Nos ferrailleurs façonnent et posent les armatures métalliques des fondations, poteaux, poutres et dalles. Le respect des plans de ferraillage conditionne la résistance et la durabilité des ouvrages en béton arm��.',
    ['Façonnage des armatures selon les plans', 'Pose et ligature des aciers avant coulage', 'Contrôle des enrobages et des dispositions prévues']),
  specialty('11', 'maconnerie', 'Maçonnerie', 'Maçon', 'Maçonnerie & Artisan Maçon à Abidjan, Côte d’Ivoire', maconnerieSpecialty,
    'L’élévation des murs, poteaux et ouvrages de structure courants.',
    'Nos maçons élèvent les murs, poteaux et ouvrages de soubassement conformément aux plans d’exécution. Le contrôle constant des niveaux, aplombs et dimensions garantit la régularité de la structure du bâtiment.',
    ['Implantation et réalisation des fondations ou murs', 'Élévation maçonnée conforme aux plans', 'Contrôle des niveaux, aplombs et dimensions']),
  specialty('12', 'ferronnerie', 'Ferronnerie', 'Ferronnier', 'Ferronnerie & Ferronnier à Abidjan, Côte d’Ivoire', ferronnerieSpecialty,
    'La fabrication et la pose de garde-corps, grilles et portails métalliques sur mesure.',
    'Nos ferronniers fabriquent et posent les ouvrages métalliques du bâtiment : garde-corps, grilles de protection, portails et escaliers. Les dimensions relevées sur site et la protection anticorrosion garantissent des ouvrages solides et durables.',
    ['Relevé des dimensions et choix des ouvrages', 'Fabrication et pose des garde-corps, grilles et portails', 'Réglage des fermetures et contrôle des finitions']),
  specialty('13', 'peintre-en-batiment', 'Peinture en bâtiment', 'Peintre en bâtiment', 'Peintre en Bâtiment à Abidjan, Côte d’Ivoire', peintureSpecialty,
    'La préparation des supports et la peinture intérieure et extérieure des bâtiments.',
    'Nos peintres en bâtiment préparent les supports, appliquent l’impression puis les couches de finition sur les murs, plafonds et façades. Le soin apporté à chaque étape garantit un rendu uniforme et durable sous le climat d’Abidjan.',
    ['Préparation des supports : rebouchage, ponçage et dépoussiérage', 'Application de l’impression et des couches de finition', 'Contrôle de l’uniformité du rendu pièce par pièce']),
  specialty('14', 'coffreur-boiseur', 'Coffreur-boiseur', 'Coffreur-boiseur', 'Coffreur-boiseur à Abidjan | Coffrage béton', coffreurBoiseurSpecialty,
    'Le coffrage et le boisage des fondations, poteaux, poutres, dalles et escaliers en béton armé.',
    'Nos coffreurs-boiseurs préparent et assemblent les moules provisoires du béton selon les plans de structure. Ils installent les supports et l’étaiement, contrôlent les dimensions et coordonnent leur intervention avec le ferraillage avant le bétonnage.',
    ['Lecture des plans et assemblage des coffrages', 'Pose de l’étaiement et contrôle avant bétonnage', 'Décoffrage selon les prescriptions techniques']),
  ...newSpecialtyList,
];
