export type SpecialtyRichContent = {
  h1: string;
  description: string;
  metaDescription: string;
  definitionHeading: string;
  definitionText: string;
  tableHeading: string;
  tableHeaders: string[];
  tableRows: string[][];
  tableNote?: string;
  sections: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  benefits: string[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  quoteHeading: string;
  quoteText: string;
};

export const coffreurBoiseurContent: SpecialtyRichContent = {
  h1: 'Coffreur-boiseur à Abidjan : coffrage béton',
  description: 'ENCACI réalise les travaux de coffrage et de boisage pour les ouvrages en béton armé à Abidjan et partout en Côte d’Ivoire. Le coffreur-boiseur prépare les moules provisoires qui donnent leur forme aux fondations, poteaux, poutres, dalles et escaliers. Son intervention suit les plans de coffrage et se coordonne avec le ferraillage et le bétonnage.',
  metaDescription: 'Coffreur-boiseur à Abidjan : coffrage de poteaux, poutres, dalles et escaliers en béton armé avec ENCACI. Intervention partout en Côte d’Ivoire. Demandez un devis.',
  definitionHeading: 'Quel est le rôle du coffreur-boiseur ?',
  definitionText: 'Le coffreur-boiseur fabrique, assemble et pose les coffrages qui maintiennent le béton frais jusqu’à ce que l’ouvrage puisse être démoulé. À partir des plans d’exécution, il trace les dimensions, découpe les panneaux de bois ou de contreplaqué, puis installe les assemblages, les étais et les contreventements. Il contrôle la géométrie, la stabilité et les joints avant le coulage. Le coffrage est provisoire, contrairement à la charpente qui reste une partie du bâtiment.',
  tableHeading: 'Quels ouvrages nécessitent un coffreur-boiseur ?',
  tableHeaders: ['Ouvrage', 'Travaux de coffrage', 'Points à contrôler'],
  tableRows: [
    ['Fondations et longrines', 'Mise en forme des semelles et des liaisons prévues aux plans', 'Axes, dimensions, niveaux et maintien des panneaux'],
    ['Poteaux et voiles', 'Assemblage des faces verticales et contreventement', 'Aplomb, section, serrage et étanchéité des joints'],
    ['Poutres et chaînages', 'Pose des fonds et des joues de coffrage', 'Niveau, appuis et étaiement selon le plan'],
    ['Dalles et planchers', 'Installation des panneaux, supports et étais', 'Stabilité, épaisseur prévue et réservations'],
    ['Escaliers en béton', 'Réalisation du fond incliné et des contremarches', 'Hauteur des marches, giron et géométrie des paliers'],
  ],
  tableNote: 'Le choix du coffrage, des supports et de l’étaiement dépend des dimensions, des charges et des plans validés du projet. Il ne se décide pas uniquement à partir de la surface à couler.',
  sections: [
    { title: 'Coffrage bois, contreplaqué ou panneaux réutilisables', text: 'Le bois permet de réaliser des formes adaptées aux particularités du chantier. Le contreplaqué de coffrage sert à obtenir des faces régulières ; des panneaux réutilisables peuvent convenir aux ouvrages répétitifs. La sélection tient compte du parement recherché, du nombre de réemplois et de l’état du matériel. Les éléments déformés ou détériorés doivent être écartés avant l’assemblage.' },
    { title: 'Étaiement, boisage et sécurité avant le bétonnage', text: 'Les étais et les contreventements maintiennent le coffrage pendant la mise en œuvre du béton. Leurs appuis et leur disposition suivent les prescriptions techniques du chantier. Avant le bétonnage, les équipes vérifient les supports, les fixations, les accès et les protections. La stabilité d’un coffrage ne doit jamais être supposée à partir de son seul aspect visuel.' },
    { title: 'Une coordination avec le ferrailleur et le maçon', text: 'Le coffreur-boiseur laisse les espaces nécessaires aux armatures et aux réservations prévues pour les réseaux. Le ferrailleur pose les aciers selon les plans, puis les équipes contrôlent l’ensemble avant de couler le béton. Cette coordination évite les ouvertures improvisées, les erreurs de section et les modifications qui pourraient affecter l’ouvrage.' },
    { title: 'Décoffrage : respecter la résistance du béton', text: 'Le retrait des panneaux et des étais intervient selon la résistance atteinte par le béton, le type d’élément et les prescriptions du responsable technique. Il n’existe pas un délai universel valable pour tous les poteaux, poutres et dalles. La pluie, la chaleur, la formulation du béton et les conditions de cure doivent être prises en compte sur un chantier en Côte d’Ivoire.' },
  ],
  steps: [
    { title: 'Lecture des plans et préparation du chantier', text: 'Vérification des axes, des dimensions, des réservations et des conditions d’accès avant de préparer le matériel.' },
    { title: 'Fabrication et assemblage des coffrages', text: 'Découpe des bois et panneaux, montage des faces et préparation des raccords conformément aux plans d’exécution.' },
    { title: 'Pose, étaiement et réglages', text: 'Installation des supports et contreventements, contrôle des niveaux, des aplombs et de la stabilité.' },
    { title: 'Contrôle avant coulage', text: 'Vérification coordonnée du coffrage, des armatures et des réservations avant autorisation du bétonnage.' },
    { title: 'Décoffrage et rangement', text: 'Dépose suivant les prescriptions techniques, examen des parements puis nettoyage et tri du matériel réutilisable.' },
  ],
  benefits: [
    'Une préparation du coffrage à partir des plans de structure et des particularités de l’ouvrage.',
    'Des contrôles de géométrie, d’étaiement et de réservations avant le bétonnage.',
    'Une coordination du coffrage avec le ferraillage et les autres interventions du gros œuvre.',
    'Un périmètre de travaux défini avant l’intervention, à Abidjan et partout en Côte d’Ivoire.',
  ],
  faqHeading: 'Questions fréquentes sur le coffrage et le boisage',
  faq: [
    { q: 'Quelle différence entre un coffreur-boiseur et un charpentier ?', a: 'Le coffreur-boiseur réalise les moules et supports provisoires du béton. Le charpentier réalise notamment les structures porteuses de toiture en bois ou en métal. Ces métiers utilisent parfois des outils similaires, mais leurs ouvrages et leurs contraintes sont différents.' },
    { q: 'Quel est le prix d’un coffrage à Abidjan ?', a: 'Le prix dépend du type d’ouvrage, des dimensions, de la hauteur, des accès, du matériel nécessaire et du périmètre retenu. Transmettez les plans et la localisation du chantier pour obtenir un devis adapté ; un tarif unique au mètre carré ne couvre pas toutes les situations.' },
    { q: 'Quand peut-on décoffrer une dalle ou une poutre ?', a: 'Le délai dépend de la résistance atteinte par le béton et des prescriptions techniques de l’ouvrage. Le retrait des faces et celui des étais peuvent intervenir à des moments différents. Le responsable technique doit valider la séquence avant toute dépose.' },
    { q: 'Quels documents préparer pour demander un devis ?', a: 'Prévoyez les plans de coffrage ou de structure disponibles, les dimensions des éléments, le nombre de niveaux, la localisation et les contraintes d’accès. Précisez également si la demande concerne uniquement le coffrage ou un ensemble coffrage, ferraillage et bétonnage.' },
    { q: 'Réalisez-vous le coffrage d’escaliers en béton ?', a: 'Oui, les escaliers font partie des ouvrages pris en charge par ENCACI. Le coffrage des marches, du fond et des paliers est préparé selon les plans pour respecter la géométrie et les dimensions prévues.' },
    { q: 'Intervenez-vous en dehors d’Abidjan ?', a: 'ENCACI intervient à Abidjan et partout en Côte d’Ivoire. Les conditions d’intervention sont étudiées selon la localisation, le volume de travaux et l’organisation du chantier.' },
  ],
  quoteHeading: 'Demandez votre devis de coffrage à Abidjan',
  quoteText: 'Vous préparez les fondations, les poteaux, une dalle ou un escalier en béton ? Présentez votre projet à ENCACI avec les plans disponibles et la localisation du chantier. Appelez le 07 57 59 68 05 ou demandez un devis pour préciser les travaux de coffrage et de boisage nécessaires.',
};

export const peintureContent: SpecialtyRichContent = {
  h1: 'Peintre en bâtiment à Abidjan',
  description: 'ENCACI réalise vos travaux de peinture intérieure et extérieure à Abidjan et partout en Côte d’Ivoire. Nos peintres en bâtiment préparent les supports, appliquent l’impression et les couches de finition, puis contrôlent l’uniformité du rendu pièce par pièce.',
  metaDescription: 'Peintre en bâtiment à Abidjan : préparation des murs, impression, peinture intérieure, façades et finitions décoratives par ENCACI, partout en Côte d’Ivoire.',
  definitionHeading: 'Que fait un peintre en bâtiment ?',
  definitionText: 'Le peintre en bâtiment protège et embellit les surfaces d’un ouvrage : murs, plafonds, façades, boiseries et ferronneries. Son travail commence bien avant la première couche : rebouchage des fissures, ponçage, dépoussiérage et application d’une sous-couche. Sous le climat d’Abidjan, chaud et humide, une peinture bien choisie et bien appliquée limite les moisissures, le cloquage et le farinage des façades.',
  tableHeading: 'Peinture intérieure ou peinture de façade : quelles différences ?',
  tableHeaders: ['Critère', 'Peinture intérieure', 'Peinture de façade'],
  tableRows: [
    ['Supports', 'Murs, plafonds, boiseries', 'Murs extérieurs enduits, soubassements, garde-corps'],
    ['Type de peinture', 'Acrylique mate, satinée ou lessivable', 'Peinture de façade résistante aux UV et à la pluie'],
    ['Contraintes', 'Humidité des pièces d’eau, lavabilité', 'Soleil, pluies abondantes, air salin près de la lagune'],
    ['Préparation', 'Rebouchage, ponçage, impression', 'Nettoyage, traitement anti-mousse, fixateur, impression'],
  ],
  tableNote: 'Nous choisissons la peinture selon le support, la pièce et l’exposition du bâtiment.',
  sections: [
    { title: 'Pourquoi la préparation des supports est-elle décisive ?', text: 'Une peinture ne masque pas les défauts : fissures, trous et irrégularités restent visibles sous la lumière. Le rebouchage, le ponçage et l’impression donnent une surface saine et régulière, condition d’un rendu net et d’une bonne tenue dans le temps.' },
    { title: 'Notre métier de peintre en façade', text: 'Les façades sont exposées au soleil, aux pluies tropicales et, près de la lagune, à l’air salin. Nos peintres nettoient et traitent les murs, appliquent un fixateur puis une peinture de façade adaptée pour protéger durablement l’enduit.' },
  ],
  steps: [
    { title: 'Préparation des surfaces', text: 'Protection des sols et menuiseries, rebouchage, ponçage et dépoussiérage.' },
    { title: 'Impression', text: 'Application d’une sous-couche qui fixe le support et uniformise l’absorption.' },
    { title: 'Couches de finition', text: 'Deux couches de peinture adaptée, appliquées au rouleau, à la brosse ou au pistolet.' },
    { title: 'Contrôle du rendu', text: 'Vérification des teintes, de l’uniformité et des raccords avant réception.' },
  ],
  benefits: [
    'Des peintres qualifiés pour l’intérieur, les façades et les finitions décoratives.',
    'Des peintures choisies pour le climat chaud et humide d’Abidjan.',
    'Une coordination avec les autres métiers du chantier (plâtrerie, plaquisterie, menuiserie, carrelage).',
    'Un chantier propre : protection des sols, des menuiseries et du mobilier.',
    'Une intervention à Abidjan et dans toute la Côte d’Ivoire.',
  ],
  faqHeading: 'Questions fréquentes sur la peinture en bâtiment',
  faq: [
    { q: 'Combien de couches de peinture faut-il appliquer ?', a: 'En général, une couche d’impression puis deux couches de finition. Le nombre exact dépend du support, de la teinte choisie et de l’état des murs.' },
    { q: 'Quelle peinture choisir pour une façade à Abidjan ?', a: 'Une peinture de façade résistante aux UV, à la pluie et aux moisissures. Près de la lagune ou de la mer, il faut aussi tenir compte de l’air salin.' },
    { q: 'Quand peindre dans un chantier de construction ?', a: 'Après les enduits, les faux-plafonds, la plaquisterie et le passage des réseaux, et avant la pose des appareillages finaux. Cet ordre évite les reprises.' },
    { q: 'Peut-on repeindre sur une ancienne peinture ?', a: 'Oui, après diagnostic : lessivage, grattage des parties qui s’écaillent, rebouchage et impression si nécessaire.' },
    { q: 'Réalisez-vous des finitions décoratives ?', a: 'Oui, ENCACI réalise des effets décoratifs, des teintes sur mesure et des finitions spécifiques selon le style recherché.' },
    { q: 'Comment obtenir un devis de peinture ?', a: 'Contactez-nous avec la surface à peindre, le type de travaux (intérieur, façade, rénovation) et la localisation du chantier. Nous revenons vers vous pour étudier votre projet.' },
  ],
  quoteHeading: 'Demandez votre devis de peinture à Abidjan',
  quoteText: 'Vous avez un projet de peinture intérieure, de façade ou de rénovation ? Contactez ENCACI pour une étude de votre projet.',
};

export const charpenterieContent: SpecialtyRichContent = {
  h1: 'Charpentier bois et métallique à Abidjan',
  description: "ENCACI conçoit et monte des charpentes en bois et en métal à Abidjan et partout en Côte d’Ivoire. La charpente est l’ossature qui porte la couverture du bâtiment. Elle doit reprendre le poids de la toiture, le vent et les pluies tropicales sans fléchir.",
  metaDescription: 'ENCACI réalise vos charpentes bois et métalliques à Abidjan et partout en Côte d’Ivoire : étude, assemblage, montage et contrôle avant couverture.',
  definitionHeading: 'Qu’est-ce qu’une charpente et à quoi sert-elle ?',
  definitionText: 'La charpente est la structure porteuse de la toiture. Elle reçoit la couverture (tôle, bac acier, tuiles) et transmet les charges aux murs et aux poteaux. Une charpente mal dimensionnée provoque des fuites, des déformations et, à terme, des désordres sur toute la construction.',
  tableHeading: 'Charpente bois ou charpente métallique : que choisir ?',
  tableHeaders: ['Critère', 'Charpente bois', 'Charpente métallique'],
  tableRows: [
    ['Usage courant', 'Maisons, villas, petits bâtiments', 'Hangars, entrepôts, grandes portées, commerces'],
    ['Portée', 'Petite à moyenne', 'Moyenne à grande'],
    ['Entretien', 'Traitement contre termites et humidité', 'Protection contre la corrosion (galvanisation, antirouille)'],
    ['Montage', 'Taille et assemblage précis', 'Pièces préparées, montage rapide'],
  ],
  tableNote: 'Nous étudions votre projet avant de choisir le matériau et le type de ferme.',
  sections: [
    { title: 'Notre métier de charpentier bois', text: 'Nos charpentiers bois taillent et assemblent des fermes, pannes et chevrons adaptés à votre toiture. Le bois est sélectionné et traité contre les termites et l’humidité, deux risques majeurs en climat lagunaire.' },
    { title: 'Notre métier de charpentier métallique', text: 'Nos charpentiers métalliques montent des structures en profilés d’acier : fermes, poteaux, pannes et portiques. Les éléments sont protégés contre la corrosion, notamment près des zones côtières et lagunaires.' },
  ],
  steps: [
    { title: 'Étude de la structure', text: 'Analyse de la portée, des charges et de l’usage, puis choix du système porteur.' },
    { title: 'Taille, assemblage et montage', text: 'Fabrication des éléments et pose de la charpente sur site.' },
    { title: 'Contrôle avant couverture', text: 'Vérification des niveaux, des aplombs et des fixations.' },
  ],
  benefits: [
    'Un savoir-faire dédié à chaque matériau, bois et métal.',
    'Une coordination avec les autres corps de métier du chantier (gros œuvre, couverture, étanchéité).',
    'Des contrôles systématiques avant la pose de la couverture.',
    'Une intervention à Abidjan et dans toute la Côte d’Ivoire.',
  ],
  faqHeading: 'Questions fréquentes sur la charpente',
  faq: [
    { q: 'Quelle est la différence entre une charpente bois et une charpente métallique ?', a: 'La charpente bois convient surtout aux habitations et aux portées modestes. La charpente métallique est privilégiée pour les grandes portées, les hangars et les bâtiments commerciaux. Le choix se fait selon les charges et l’usage.' },
    { q: 'Comment protéger une charpente bois des termites à Abidjan ?', a: 'Il faut un bois adapté, un traitement préventif et une ventilation correcte de la toiture. Le traitement se fait avant le montage, puis se contrôle régulièrement.' },
    { q: 'Comment éviter la corrosion d’une charpente métallique ?', a: 'On utilise de l’acier galvanisé ou une protection antirouille appliquée avant la pose, avec un entretien des points de fixation.' },
    { q: 'Que contrôlez-vous avant la pose de la couverture ?', a: 'Nous vérifions les niveaux, les aplombs et les fixations. Une erreur à ce stade se répercute sur toute la toiture.' },
    { q: 'Intervenez-vous en dehors d’Abidjan ?', a: 'Oui, ENCACI intervient partout en Côte d’Ivoire.' },
    { q: 'Comment obtenir un devis de charpente ?', a: 'Contactez-nous avec le type de bâtiment, la surface à couvrir et la localisation du chantier. Nous revenons vers vous pour étudier votre projet.' },
  ],
  quoteHeading: 'Demandez votre devis de charpente à Abidjan',
  quoteText: 'Vous avez un projet de charpente bois ou métallique ? Contactez ENCACI pour une étude de votre projet.',
};

export const electriciteContent: SpecialtyRichContent = {
  h1: 'Électricien bâtiment à Abidjan',
  description: 'ENCACI conçoit et installe les réseaux électriques de votre bâtiment à Abidjan et partout en Côte d’Ivoire, du tableau de distribution aux points d’usage. Chaque installation est pensée selon les usages des pièces et vérifiée avant sa mise en service.',
  metaDescription: 'ENCACI réalise vos installations électriques à Abidjan et partout en Côte d’Ivoire : étude, pose des circuits, tableaux de protection et contrôle de conformité.',
  definitionHeading: 'Qu’est-ce que l’électricité en bâtiment ?',
  definitionText: 'L’électricité en bâtiment regroupe tous les réseaux qui alimentent un ouvrage en énergie : tableau de distribution, circuits, gaines, câbles, prises, éclairage et protections. Une installation bien conçue assure le confort au quotidien et protège les personnes et les équipements contre les surcharges et les défauts d’isolement.',
  tableHeading: 'Que comprend une installation électrique complète ?',
  tableHeaders: ['Élément', 'Rôle'],
  tableRows: [
    ['Tableau de distribution', 'Répartit le courant entre les circuits du bâtiment'],
    ['Protections (disjoncteurs, différentiels)', 'Coupent le courant en cas de surcharge ou de défaut'],
    ['Gaines et câblage', 'Acheminent l’électricité jusqu’aux points d’usage'],
    ['Points d’usage', 'Prises, éclairage, équipements (climatisation, cuisine, etc.)'],
  ],
  sections: [
    { title: 'Notre métier d’électricien du bâtiment', text: 'Nos électriciens du bâtiment implantent les circuits, posent les gaines et câblages et installent les tableaux de protection. Chaque installation est pensée selon les usages des pièces et vérifiée avant sa mise en service.' },
  ],
  steps: [
    { title: 'Étude et implantation des circuits', text: 'Analyse des usages, des puissances et du plan du bâtiment, puis tracé des réseaux.' },
    { title: 'Pose des gaines, câbles et tableaux de protection', text: 'Installation du réseau, en coordination avec le gros œuvre et les autres corps de métier.' },
    { title: 'Essais et contrôle de conformité', text: 'Vérification de l’installation avant sa mise en service.' },
  ],
  benefits: [
    'Des circuits pensés selon l’usage réel de chaque pièce.',
    'Une coordination avec les autres métiers du chantier (maçonnerie, plomberie, finitions).',
    'Des essais systématiques avant la mise en service.',
    'Une intervention à Abidjan et dans toute la Côte d’Ivoire.',
  ],
  faqHeading: 'Questions fréquentes sur l’électricité en bâtiment',
  faq: [
    { q: 'Que fait un électricien du bâtiment ?', a: 'Il étudie, pose et contrôle les réseaux électriques d’un bâtiment : circuits, gaines, câblage, tableau de distribution et points d’usage, jusqu’à la mise en service.' },
    { q: 'À quoi sert le tableau de distribution ?', a: 'Il répartit le courant entre les différents circuits du bâtiment et regroupe les protections (disjoncteurs, différentiels) qui coupent le courant en cas de surcharge ou de défaut.' },
    { q: 'Pourquoi faire contrôler une installation avant la mise en service ?', a: 'Pour vérifier la conformité du câblage, des protections et des points d’usage, et prévenir les risques de surcharge ou de défaut d’isolement.' },
    { q: 'Quand faut-il intégrer l’électricité dans un chantier de construction ?', a: 'Dès la phase de gros œuvre, pour implanter les gaines et câblages en coordination avec les autres corps de métier avant les finitions.' },
    { q: 'Intervenez-vous en dehors d’Abidjan ?', a: 'Oui, ENCACI intervient partout en Côte d’Ivoire.' },
    { q: 'Comment obtenir un devis d’électricité ?', a: 'Contactez-nous avec le type de bâtiment, les besoins en circuits et équipements et la localisation du chantier. Nous revenons vers vous pour étudier votre projet.' },
  ],
  quoteHeading: 'Demandez votre devis d’électricité à Abidjan',
  quoteText: 'Vous avez un projet d’installation ou de rénovation électrique ? Contactez ENCACI pour une étude de votre projet.',
};

const devisFaq = (label: string, details: string) => ({
  q: `Comment obtenir un devis ${label} ?`,
  a: `Contactez-nous avec ${details} et la localisation du chantier. Nous revenons vers vous pour définir précisément le périmètre de l’intervention.`,
});
const horsAbidjanFaq = { q: 'Intervenez-vous en dehors d’Abidjan ?', a: 'Oui, ENCACI intervient partout en Côte d’Ivoire.' };
const zoneBenefit = 'Une intervention à Abidjan et dans toute la Côte d’Ivoire.';

export const plomberieContent: SpecialtyRichContent = {
  h1: 'Plombier sanitaire à Abidjan',
  description: 'ENCACI installe les réseaux d’eau et les équipements sanitaires de vos bâtiments à Abidjan et partout en Côte d’Ivoire, de l’alimentation à l’évacuation. Les pentes, les raccords et les essais d’étanchéité sont contrôlés avant la pose des équipements définitifs.',
  metaDescription: 'Plombier sanitaire à Abidjan : distribution d’eau froide et chaude, réseaux d’évacuation, raccordement des sanitaires et essais d’étanchéité par ENCACI.',
  definitionHeading: 'Qu’est-ce que la plomberie sanitaire ?',
  definitionText: 'La plomberie sanitaire regroupe les réseaux qui amènent l’eau dans un bâtiment et ceux qui évacuent les eaux usées, ainsi que les équipements raccordés : lavabos, douches, WC, éviers, chauffe-eau. Un réseau mal posé provoque des fuites, des remontées d’odeurs et des dégâts cachés dans les murs et les dalles.',
  tableHeading: 'Que comprend une installation de plomberie sanitaire ?',
  tableHeaders: ['Élément', 'Rôle'],
  tableRows: [
    ['Distribution d’eau froide', 'Alimente les points d’eau du bâtiment'],
    ['Distribution d’eau chaude', 'Relie la production d’eau chaude aux points d’usage'],
    ['Réseaux d’évacuation', 'Évacuent les eaux usées avec des pentes adaptées'],
    ['Équipements sanitaires', 'Lavabos, douches, WC, éviers, raccordés au réseau'],
  ],
  sections: [
    { title: 'Notre métier de plombier sanitaire', text: 'Nos plombiers sanitaires installent les réseaux d’alimentation en eau froide et chaude ainsi que les évacuations des eaux usées. Ils respectent les pentes, soignent les raccords et testent le réseau avant de poser les équipements définitifs.' },
  ],
  steps: [
    { title: 'Distribution d’eau froide et d’eau chaude', text: 'Tracé et pose des réseaux d’alimentation jusqu’aux points d’usage.' },
    { title: 'Réseaux d’évacuation et raccordement des équipements', text: 'Pose des évacuations avec les pentes nécessaires, puis raccordement des équipements.' },
    { title: 'Essais d’étanchéité et de bon fonctionnement', text: 'Vérification du réseau avant la mise en service.' },
  ],
  benefits: [
    'Un savoir-faire dédié à la plomberie sanitaire.',
    'Une coordination avec les autres métiers du chantier (maçonnerie, électricité, carrelage, menuiserie).',
    'Des essais d’étanchéité avant la pose des équipements définitifs.',
    zoneBenefit,
  ],
  faqHeading: 'Questions fréquentes sur la plomberie sanitaire',
  faq: [
    { q: 'Que fait un plombier sanitaire ?', a: 'Il installe les réseaux d’alimentation en eau froide et chaude, les évacuations des eaux usées et les équipements sanitaires. Il vérifie ensuite l’étanchéité et le bon fonctionnement de l’ensemble.' },
    { q: 'Pourquoi les pentes d’évacuation sont-elles importantes ?', a: 'Une pente correcte permet aux eaux usées de s’écouler seules. Une pente insuffisante provoque des bouchons, des stagnations et des mauvaises odeurs.' },
    { q: 'Pourquoi faire un essai d’étanchéité avant la pose des équipements ?', a: 'Une fuite détectée à ce stade se répare facilement. Une fuite découverte après le carrelage et la pose des équipements oblige à casser des finitions.' },
    { q: 'Quand intégrer la plomberie dans un chantier de construction ?', a: 'Dès la conception. Les réseaux doivent être prévus avant les dalles, les enduits et les carrelages, en lien avec les autres corps de métier.' },
    horsAbidjanFaq,
    devisFaq('de plomberie', 'le type de bâtiment, le nombre de points d’eau'),
  ],
  quoteHeading: 'Demandez votre devis de plomberie à Abidjan',
  quoteText: 'Vous avez un projet de plomberie sanitaire ? Demandez un devis à ENCACI ou appelez le 07 57 59 68 05.',
};

export const menuiserieContent: SpecialtyRichContent = {
  h1: 'Menuisier bois, aluminium et PVC à Abidjan',
  description: 'ENCACI fabrique et pose des portes, des fenêtres, des placards et des agencements intérieurs sur mesure à Abidjan et partout en Côte d’Ivoire. Les dimensions sont relevées sur site pour garantir un ajustement précis à chaque ouverture.',
  metaDescription: 'Menuisier à Abidjan : fabrication et pose sur mesure de portes, fenêtres, placards et agencements en bois, aluminium et PVC par ENCACI.',
  definitionHeading: 'Qu’est-ce que la menuiserie du bâtiment ?',
  definitionText: 'La menuiserie regroupe la fabrication et la pose des ouvrages qui ferment, équipent et aménagent un bâtiment : portes, fenêtres, placards, escaliers, agencements. Ces éléments assurent la sécurité, le confort et l’esthétique, et leur étanchéité protège l’intérieur de la pluie et de la poussière.',
  tableHeading: 'Menuiserie bois, aluminium ou PVC : que choisir ?',
  tableHeaders: ['Critère', 'Bois', 'Aluminium', 'PVC'],
  tableRows: [
    ['Usage courant', 'Portes intérieures, placards, agencements', 'Fenêtres, baies vitrées, façades de commerces', 'Fenêtres et portes-fenêtres d’habitation'],
    ['Atout principal', 'Rendu chaleureux, fabrication sur mesure', 'Solidité, profils fins, grandes ouvertures', 'Entretien réduit, bonne étanchéité'],
    ['Point d’attention', 'Traitement contre l’humidité et les termites', 'Qualité des joints et du vitrage', 'Choix du coloris et du profilé'],
  ],
  tableNote: 'Le bon matériau dépend de l’usage, de l’exposition et du budget. Nous l’étudions avec vous avant la fabrication.',
  sections: [
    { title: 'Notre métier de menuisier', text: 'Nos menuisiers fabriquent et posent les ouvrages en bois, aluminium ou PVC : portes, fenêtres, placards et agencements intérieurs. Ils relèvent les dimensions sur site, fabriquent chaque pièce sur mesure, la posent, règlent les ouvrants et contrôlent l’étanchéité.' },
    { title: 'Pourquoi prendre les mesures sur site ?', text: 'Les ouvertures d’un bâtiment ne sont jamais parfaitement identiques aux plans. Un relevé sur place évite les jeux, les défauts d’équerre et les infiltrations d’air ou d’eau. C’est la condition d’un ajustement précis.' },
  ],
  steps: [
    { title: 'Prise de mesures et fabrication sur mesure', text: 'Relevé des dimensions sur site, puis fabrication adaptée à chaque ouverture.' },
    { title: 'Pose des ouvrages et réglage des ouvrants', text: 'Installation, mise d’aplomb et réglage pour une ouverture et une fermeture fluides.' },
    { title: 'Contrôle de l’étanchéité et des finitions', text: 'Vérification des joints, des fixations et de l’aspect final.' },
  ],
  benefits: [
    'Un savoir-faire dédié au bois, à l’aluminium et au PVC.',
    'Une fabrication sur mesure à partir de dimensions relevées sur site.',
    'Un réglage des ouvrants et un contrôle de l’étanchéité à la pose.',
    'Une coordination avec les autres métiers du chantier (maçonnerie, plâtrerie, carrelage, peinture, vitrerie).',
    zoneBenefit,
  ],
  faqHeading: 'Questions fréquentes sur la menuiserie',
  faq: [
    { q: 'Que fait un menuisier du bâtiment ?', a: 'Il fabrique et pose des portes, des fenêtres, des placards et des agencements intérieurs en bois, aluminium ou PVC, puis règle les ouvrants et contrôle l’étanchéité.' },
    { q: 'Quelle différence entre menuiserie bois, aluminium et PVC ?', a: 'Le bois offre un rendu chaleureux et se prête au sur mesure. L’aluminium est solide et permet de grandes ouvertures. Le PVC demande peu d’entretien et assure une bonne étanchéité.' },
    { q: 'Pourquoi fabriquer sur mesure ?', a: 'Chaque ouverture a ses propres dimensions. Le sur mesure garantit un ajustement précis, une meilleure étanchéité et un meilleur rendu.' },
    { q: 'Comment protéger une menuiserie bois à Abidjan ?', a: 'Il faut un bois adapté au climat, un traitement contre l’humidité et les termites, et une finition protectrice entretenue régulièrement.' },
    { q: 'Quand poser les menuiseries dans un chantier ?', a: 'Après la maçonnerie et avant les finitions. Les portes et fenêtres se posent une fois les ouvertures réalisées, puis la peinture et le carrelage viennent finir l’ensemble.' },
    horsAbidjanFaq,
    devisFaq('de menuiserie', 'le type d’ouvrages, le nombre d’ouvertures'),
  ],
  quoteHeading: 'Demandez votre devis de menuiserie à Abidjan',
  quoteText: 'Vous avez un projet de portes, fenêtres ou placards ? Demandez un devis à ENCACI ou appelez le 07 57 59 68 05.',
};

export const etancheiteContent: SpecialtyRichContent = {
  h1: 'Étanchéité à Abidjan : toitures-terrasses et ouvrages enterrés',
  description: 'ENCACI réalise l’étanchéité des toitures-terrasses, des fondations et des ouvrages enterrés à Abidjan et partout en Côte d’Ivoire. Nos étancheurs protègent le bâtiment contre les infiltrations d’eau, l’une des premières causes de dégradation du béton, des plafonds et des installations électriques dans le climat tropical ivoirien.',
  metaDescription: 'Étancheur à Abidjan : étanchéité de toitures-terrasses, balcons, fondations et ouvrages enterrés, neuf ou réfection, par ENCACI en Côte d’Ivoire.',
  definitionHeading: 'Qu’est-ce que l’étanchéité d’un bâtiment ?',
  definitionText: 'L’étanchéité est l’ensemble des couches et des traitements qui empêchent l’eau de pénétrer dans une structure. Elle concerne les surfaces horizontales ou faiblement inclinées, comme les toitures-terrasses, balcons et terrasses, et les parties du bâtiment en contact avec le sol, comme les fondations, sous-sols, cuves et fosses.',
  tableHeading: 'Nos prestations d’étanchéité',
  tableHeaders: ['Ouvrage', 'Ce que nous traitons'],
  tableRows: [
    ['Toitures-terrasses', 'Étanchéité neuve ou réfection, accessibles ou non accessibles'],
    ['Balcons et terrasses', 'Protection des dalles et des zones de circulation'],
    ['Fondations et ouvrages enterrés', 'Protection des murs enterrés, sous-sols, fosses et cuves'],
    ['Points singuliers', 'Relevés, acrotères, joints de dilatation, traversées, souches'],
    ['Évacuation des eaux', 'Contrôle des pentes, naissances d’eaux pluviales et trop-pleins'],
  ],
  sections: [
    { title: 'Pourquoi l’étanchéité est essentielle en Côte d’Ivoire', text: 'Les saisons des pluies mettent à rude épreuve les toitures-terrasses mal protégées. La chaleur et le rayonnement solaire provoquent des dilatations répétées qui fatiguent les revêtements non adaptés. Une nappe phréatique haute et des sols humides exposent en permanence les ouvrages enterrés. Une fuite entraîne fissures, corrosion des armatures, moisissures et dégâts sur les plafonds, le mobilier et les installations.' },
    { title: 'Quel système d’étanchéité choisir ?', text: 'Il n’existe pas de solution unique. Le choix dépend du support (béton, dalle existante, ancien revêtement), de l’exposition (soleil direct, eaux stagnantes, humidité du sol), de l’usage (toiture inaccessible, terrasse de circulation, toiture technique) ainsi que du budget et de la durabilité attendue. Nos équipes recommandent le système le plus adapté après visite ou étude du projet.' },
    { title: 'Signes qu’une étanchéité doit être refaite', text: 'Taches d’humidité ou auréoles au plafond, eau stagnante sur la toiture après la pluie, revêtement fissuré, cloqué ou décollé, infiltrations au niveau des relevés ou des évacuations, odeur de moisi dans les pièces sous la terrasse.' },
  ],
  steps: [
    { title: 'Diagnostic du support', text: 'État du béton, pentes, fissures, zones d’humidité.' },
    { title: 'Préparation des supports', text: 'Préparation et traitement des points singuliers.' },
    { title: 'Application du système d’étanchéité', text: 'Système adapté au support, à l’exposition et à l’usage (membranes bitumineuses, résines, systèmes liquides, selon le cas).' },
    { title: 'Contrôle des relevés et de l’évacuation des eaux', text: 'Vérification avant la réception.' },
    { title: 'Réception du chantier', text: 'Remise des recommandations d’entretien.' },
  ],
  benefits: [
    'Un diagnostic du support avant toute intervention.',
    'Un système choisi selon le support, l’exposition et l’usage.',
    'Un traitement soigné des points singuliers et des évacuations.',
    'Une coordination avec le gros œuvre, la menuiserie, la plomberie et les autres corps d’état.',
    'Une intervention à Abidjan (Cocody, Marcory, Plateau, Yopougon, Abobo, Koumassi, Riviera, Bingerville…) et dans toute la Côte d’Ivoire.',
  ],
  faqHeading: 'Questions fréquentes sur l’étanchéité',
  faq: [
    { q: 'Combien coûte une étanchéité de toiture-terrasse à Abidjan ?', a: 'Le prix dépend de la surface, de l’état du support, du système choisi et de l’accessibilité du chantier. ENCACI établit un devis après étude de votre projet.' },
    { q: 'Quelle est la durée de vie d’une étanchéité ?', a: 'Elle varie selon le système, la qualité de la pose, l’exposition et l’entretien. Une étanchéité bien posée et entretenue peut durer de nombreuses années.' },
    { q: 'Peut-on refaire l’étanchéité sans tout démolir ?', a: 'Dans de nombreux cas, oui : selon l’état de l’ancien revêtement, une réfection peut être appliquée sans dépose complète. Un diagnostic permet de trancher.' },
    { q: 'Quand faut-il faire l’étanchéité d’une toiture-terrasse ?', a: 'Idéalement pendant la saison sèche, mais nous intervenons toute l’année en adaptant le planning aux conditions météo.' },
    { q: 'Intervenez-vous en dehors d’Abidjan ?', a: 'Oui, ENCACI intervient dans toute la Côte d’Ivoire.' },
    { q: 'L’étanchéité fait-elle partie d’un chantier global ?', a: 'Souvent. Ce métier intervient en lien avec le gros œuvre, la menuiserie, la plomberie et les autres corps d’état d’ENCACI, ce qui évite les problèmes de coordination.' },
  ],
  quoteHeading: 'Demandez votre devis d’étanchéité à Abidjan',
  quoteText: 'Une fuite ou un projet de construction ? Décrivez-nous votre besoin, nous définissons avec vous le périmètre de l’intervention. Appelez le 07 57 59 68 05.',
};

export const vitrerieContent: SpecialtyRichContent = {
  h1: 'Vitrerie et miroiterie à Abidjan : vitrages, miroirs et ensembles vitrés sur mesure',
  description: 'ENCACI pose des vitrages, des miroirs et des ensembles vitrés sur mesure à Abidjan et partout en Côte d’Ivoire. Nos vitriers et miroitiers relèvent vos ouvertures, choisissent le verre adapté (sécurité, dimensions, usage) et assurent la découpe, la pose et le contrôle des finitions.',
  metaDescription: 'Vitrier et miroitier à Abidjan : vitrages, vitrines, cloisons vitrées, miroirs et verres de sécurité sur mesure, découpe et pose par ENCACI.',
  definitionHeading: 'Quelle différence entre vitrier et miroitier ?',
  definitionText: 'Le vitrier pose les vitrages des ouvertures : fenêtres, portes vitrées, baies, vitrines et cloisons. Le miroitier travaille le verre décoratif et fonctionnel : miroirs, crédences, habillages muraux et garde-corps en verre. Chez ENCACI, une même équipe couvre les deux métiers, ce qui simplifie votre chantier.',
  tableHeading: 'Nos prestations de vitrerie et de miroiterie',
  tableHeaders: ['Ouvrage', 'Ce que nous réalisons'],
  tableRows: [
    ['Vitrages d’ouvertures', 'Fenêtres, portes-fenêtres, baies vitrées, remplacement de vitres cassées'],
    ['Vitrines et façades vitrées', 'Commerces, bureaux, halls, vitrages sur mesure'],
    ['Cloisons et portes en verre', 'Séparations vitrées, portes de bureaux, douches à l’italienne'],
    ['Miroirs', 'Miroirs muraux, salles de bains, dressings, salles de sport'],
    ['Habillages en verre', 'Crédences de cuisine, garde-corps, dessus de table, étagères'],
    ['Verres de sécurité', 'Verre trempé et feuilleté selon l’usage et la hauteur de pose'],
  ],
  sections: [
    { title: 'Comment choisir son vitrage', text: 'Le bon verre dépend de quatre critères : les dimensions de l’ouverture et le poids du vitrage ; la sécurité, avec du verre trempé ou feuilleté pour les zones de passage, les garde-corps, les douches et les parties basses ; l’exposition (ensoleillement, chaleur, bruit de la rue) ; l’usage (habitation, commerce, bureau, espace humide). Nos équipes vous conseillent le vitrage et les fixations adaptés après relevé sur place.' },
    { title: 'Pourquoi faire appel à un professionnel pour poser du verre', text: 'Sécurité : un vitrage mal calé ou mal fixé présente un risque de chute et de blessure. Précision : une erreur de quelques millimètres sur un verre sur mesure impose de le refaire. Durabilité : joints, calages et fixations adaptés limitent les infiltrations et les casses. Esthétique : des finitions soignées, sans traces ni jeux visibles.' },
  ],
  steps: [
    { title: 'Relevé des ouvertures', text: 'Prise de côtes précises sur place.' },
    { title: 'Choix du vitrage et des fixations', text: 'Sélection selon le besoin, la sécurité et l’usage.' },
    { title: 'Découpe sur mesure', text: 'Découpe du verre ou du miroir aux dimensions relevées.' },
    { title: 'Pose des vitrages et miroirs', text: 'Installation, calage et fixation.' },
    { title: 'Contrôle des fixations et des finitions', text: 'Vérification avant la réception.' },
  ],
  benefits: [
    'Une même équipe pour la vitrerie et la miroiterie.',
    'Un verre choisi selon la sécurité, l’exposition et l’usage.',
    'Une découpe sur mesure après relevé sur place.',
    'Une coordination avec la menuiserie, la plaquisterie, la peinture et les autres corps d’état.',
    'Une intervention à Abidjan (Cocody, Marcory, Plateau, Yopougon, Abobo, Koumassi, Riviera, Bingerville…) et dans toute la Côte d’Ivoire.',
  ],
  faqHeading: 'Questions fréquentes sur la vitrerie et la miroiterie',
  faq: [
    { q: 'Combien coûte la pose d’un vitrage ou d’un miroir à Abidjan ?', a: 'Le prix dépend du type de verre, des dimensions, de l’épaisseur, de la complexité de la pose et de l’accessibilité. ENCACI établit un devis après relevé ou étude de votre projet.' },
    { q: 'Quelle est la différence entre verre trempé et verre feuilleté ?', a: 'Le verre trempé est plus résistant aux chocs et se brise en petits morceaux peu coupants. Le verre feuilleté associe plusieurs verres collés par un film : en cas de casse, les fragments restent maintenus. Le choix dépend de l’usage et de l’emplacement.' },
    { q: 'Fabriquez-vous des miroirs et vitrages sur mesure ?', a: 'Oui, les vitrages et miroirs sont découpés aux dimensions de vos ouvertures et de vos espaces après relevé.' },
    { q: 'Pouvez-vous remplacer un vitrage cassé ?', a: 'Oui. Nous relevons l’ouverture, choisissons le vitrage adapté et le posons.' },
    { q: 'Intervenez-vous en dehors d’Abidjan ?', a: 'Oui, ENCACI intervient dans toute la Côte d’Ivoire.' },
    { q: 'La vitrerie fait-elle partie d’un chantier global ?', a: 'Souvent. Ce métier intervient en lien avec la menuiserie, la plaquisterie, la peinture et les autres corps d’état d’ENCACI, ce qui évite les problèmes de coordination.' },
  ],
  quoteHeading: 'Demandez votre devis de vitrerie à Abidjan',
  quoteText: 'Un vitrage à remplacer ou un projet sur mesure ? Décrivez-nous votre besoin, nous définissons avec vous le périmètre de l’intervention. Appelez le 07 57 59 68 05.',
};

export const platrerieContent: SpecialtyRichContent = {
  h1: 'Plâtrier et faux-plafonniste à Abidjan',
  description: 'ENCACI réalise les enduits au plâtre et les plafonds suspendus à Abidjan et partout en Côte d’Ivoire. Ces travaux préparent ou achèvent les finitions intérieures. Le choix de la technique dépend du support et du rendu recherché.',
  metaDescription: 'Plâtrier et faux-plafonniste à Abidjan : préparation des supports, enduits au plâtre, pose de faux-plafonds et dressage avant peinture par ENCACI.',
  definitionHeading: 'Qu’est-ce que la plâtrerie et les faux-plafonds ?',
  definitionText: 'La plâtrerie regroupe les enduits au plâtre appliqués sur les murs et les plafonds pour obtenir des surfaces lisses et régulières. Le faux-plafond est un plafond suspendu sous la dalle ou la charpente. Il améliore le rendu intérieur et permet de cacher les gaines, les câbles et les réseaux.',
  tableHeading: 'Enduit au plâtre ou faux-plafond : que choisir ?',
  tableHeaders: ['Critère', 'Enduit au plâtre', 'Faux-plafond'],
  tableRows: [
    ['Principe', 'Couche appliquée directement sur le support', 'Plafond suspendu sous la dalle ou la charpente'],
    ['Objectif', 'Surface lisse, prête à peindre', 'Rendu soigné, dissimulation des réseaux'],
    ['Usage courant', 'Murs et plafonds de pièces de vie', 'Salons, bureaux, commerces, circulations'],
    ['Point d’attention', 'Qualité du support et du dressage', 'Fixation et planéité de l’ossature'],
  ],
  tableNote: 'Nous étudions le support et le rendu attendu avant de choisir la technique.',
  sections: [
    { title: 'Notre métier de plâtrier et de faux-plafonniste', text: 'Nos plâtriers préparent les supports, appliquent les enduits et dressent les surfaces. Nos faux-plafonniers posent les plafonds suspendus et leur ossature, en coordination avec l’électricité pour les points lumineux et avec la plomberie ou la climatisation pour les réseaux qui passent au-dessus.' },
    { title: 'Pourquoi le dressage des surfaces est-il décisif ?', text: 'La peinture ne cache pas les défauts d’une surface. Une paroi mal dressée laisse apparaître les ondulations, surtout sous une lumière rasante. Un dressage soigné donne un fond régulier et un rendu final propre.' },
  ],
  steps: [
    { title: 'Préparation et nettoyage des supports', text: 'Élimination de la poussière et des défauts du support pour une bonne accroche.' },
    { title: 'Application des enduits ou pose des faux plafonds', text: 'Exécution selon la technique retenue.' },
    { title: 'Dressage des surfaces avant peinture', text: 'Mise à niveau et lissage pour un rendu régulier.' },
  ],
  benefits: [
    'Un savoir-faire dédié à la plâtrerie et aux faux-plafonds.',
    'Une technique choisie selon le support et le rendu recherché.',
    'Une préparation rigoureuse des supports avant application.',
    'Une coordination avec les autres métiers du chantier (électricité, plomberie, peinture, carrelage).',
    zoneBenefit,
  ],
  faqHeading: 'Questions fréquentes sur la plâtrerie et les faux-plafonds',
  faq: [
    { q: 'Que fait un plâtrier ?', a: 'Il applique des enduits au plâtre sur les murs et les plafonds pour obtenir des surfaces lisses, prêtes à recevoir la peinture. Il prépare le support et dresse les surfaces.' },
    { q: 'À quoi sert un faux-plafond ?', a: 'Il améliore le rendu intérieur d’une pièce et permet de dissimuler gaines, câbles et réseaux. Il structure aussi l’éclairage.' },
    { q: 'Pourquoi préparer et nettoyer le support avant l’enduit ?', a: 'Un support poussiéreux ou abîmé empêche une bonne accroche de l’enduit. Une préparation soignée évite les fissures et les décollements.' },
    { q: 'Quand poser un faux-plafond dans un chantier ?', a: 'Après le passage des réseaux (électricité, plomberie, climatisation) et avant la peinture. Cet ordre évite de reprendre les finitions.' },
    horsAbidjanFaq,
    devisFaq('de plâtrerie ou de faux-plafond', 'le type de pièces, la surface à traiter'),
  ],
  quoteHeading: 'Demandez votre devis de plâtrerie et faux-plafonds à Abidjan',
  quoteText: 'Vous avez un projet de finitions intérieures ? Demandez un devis à ENCACI ou appelez le 07 57 59 68 05.',
};

export const ferraillageContent: SpecialtyRichContent = {
  h1: 'Ferrailleur à Abidjan',
  description: 'ENCACI façonne et pose les armatures métalliques des ouvrages en béton armé à Abidjan et partout en Côte d’Ivoire : fondations, poteaux, poutres et dalles. Le respect des plans de ferraillage conditionne la résistance et la durabilité de l’ouvrage.',
  metaDescription: 'Ferrailleur à Abidjan : façonnage et pose des armatures pour béton armé (fondations, poteaux, poutres, dalles) et contrôle des enrobages par ENCACI.',
  definitionHeading: 'Qu’est-ce que le ferraillage ?',
  definitionText: 'Le ferraillage est l’ensemble des armatures en acier placées dans le coffrage avant le coulage du béton. Le béton résiste bien à la compression, mais mal à la traction. Les aciers prennent en charge les efforts de traction et de flexion, ce qui donne au béton armé sa solidité.',
  tableHeading: 'Où pose-t-on des armatures dans un bâtiment ?',
  tableHeaders: ['Ouvrage', 'Rôle des armatures'],
  tableRows: [
    ['Fondations', 'Répartissent les charges du bâtiment vers le sol'],
    ['Poteaux', 'Reprennent les charges verticales et évitent la rupture'],
    ['Poutres', 'Résistent à la flexion et à la traction'],
    ['Dalles', 'Répartissent les charges d’un plancher ou d’une terrasse'],
  ],
  sections: [
    { title: 'Notre métier de ferrailleur', text: 'Nos ferrailleurs façonnent les aciers selon les plans de ferraillage : coupe, cintrage, assemblage des cages et des nappes. Ils les posent ensuite dans les coffrages et les ligaturent pour qu’ils ne bougent pas pendant le coulage.' },
    { title: 'Pourquoi l’enrobage compte-t-il ?', text: 'L’enrobage est la couche de béton qui recouvre les aciers. Il les protège de l’humidité et de la corrosion. Un enrobage insuffisant laisse l’acier rouiller, ce qui fait éclater le béton et réduit la durée de vie de l’ouvrage. Le climat humide d’Abidjan rend ce contrôle d’autant plus important.' },
  ],
  steps: [
    { title: 'Façonnage des armatures selon les plans', text: 'Coupe et cintrage des aciers aux dimensions prévues.' },
    { title: 'Pose et ligature des aciers avant coulage', text: 'Mise en place dans les coffrages et fixation des armatures.' },
    { title: 'Contrôle des enrobages et des dispositions prévues', text: 'Vérification de l’épaisseur de béton autour des aciers et de la conformité aux plans.' },
  ],
  benefits: [
    'Un savoir-faire dédié au ferraillage et au béton armé.',
    'Un respect strict des plans de ferraillage.',
    'Un contrôle avant coulage, quand les corrections sont encore possibles.',
    'Une coordination avec les autres métiers du chantier (maçonnerie, coffrage, plomberie, électricité).',
    zoneBenefit,
  ],
  faqHeading: 'Questions fréquentes sur le ferraillage',
  faq: [
    { q: 'Que fait un ferrailleur ?', a: 'Il façonne et pose les armatures métalliques des ouvrages en béton armé : fondations, poteaux, poutres et dalles. Il les ligature et vérifie leur position avant le coulage.' },
    { q: 'Pourquoi le béton a-t-il besoin d’armatures ?', a: 'Le béton résiste à la compression mais peu à la traction. Les armatures en acier compensent cette faiblesse et évitent la fissuration et la rupture.' },
    { q: 'Pourquoi respecter les plans de ferraillage ?', a: 'Ces plans fixent le diamètre, le nombre et l’espacement des aciers selon les charges. Un écart peut réduire la résistance de l’ouvrage.' },
    { q: 'Qu’est-ce que l’enrobage des aciers ?', a: 'C’est l’épaisseur de béton qui protège les armatures de l’humidité et de la corrosion. Elle est contrôlée avant le coulage.' },
    { q: 'Pourquoi contrôler le ferraillage avant de couler le béton ?', a: 'Une fois le béton coulé, les aciers ne sont plus visibles. Une erreur de position ou d’enrobage ne peut plus être corrigée sans démolir.' },
    horsAbidjanFaq,
    devisFaq('de ferraillage', 'les plans du projet, le type d’ouvrage'),
  ],
  quoteHeading: 'Demandez votre devis de ferraillage à Abidjan',
  quoteText: 'Vous avez un projet en béton armé ? Demandez un devis à ENCACI ou appelez le 07 57 59 68 05.',
};

export const maconnerieContent: SpecialtyRichContent = {
  h1: 'Maçon à Abidjan',
  description: 'ENCACI élève les murs, les poteaux et les ouvrages de structure courants à Abidjan et partout en Côte d’Ivoire. Nos maçons travaillent conformément aux plans d’exécution et contrôlent en continu les niveaux, les aplombs et les dimensions pour garantir la régularité de la structure.',
  metaDescription: 'Maçon à Abidjan : fondations, soubassements, murs et poteaux conformes aux plans d’exécution, avec contrôle des niveaux et aplombs par ENCACI.',
  definitionHeading: 'Qu’est-ce que la maçonnerie ?',
  definitionText: 'La maçonnerie regroupe les travaux qui construisent la structure et l’enveloppe d’un bâtiment : fondations, murs, poteaux et ouvrages de soubassement. Elle réalise l’ossature sur laquelle s’appuient tous les autres corps de métier. Une erreur de niveau ou d’aplomb à ce stade se répercute sur tout le chantier.',
  tableHeading: 'Quels ouvrages réalise un maçon ?',
  tableHeaders: ['Ouvrage', 'Rôle'],
  tableRows: [
    ['Fondations', 'Transmettent les charges du bâtiment au sol'],
    ['Soubassements', 'Relient les fondations à l’élévation et protègent le bas des murs'],
    ['Murs', 'Délimitent les espaces et participent à la stabilité'],
    ['Poteaux', 'Reprennent les charges verticales de la structure'],
  ],
  sections: [
    { title: 'Notre métier de maçon', text: 'Nos maçons implantent l’ouvrage à partir des plans, réalisent les fondations ou les murs, puis élèvent la maçonnerie en respectant les cotes prévues. Ils travaillent en lien étroit avec les ferrailleurs pour les éléments en béton armé.' },
    { title: 'Pourquoi contrôler niveaux et aplombs en continu ?', text: 'Un mur qui n’est pas d’aplomb ou mal nivelé fausse la pose de tout ce qui vient après : menuiseries, carrelage, plafonds, réseaux. Corriger tard coûte cher en temps et en finitions. Le contrôle constant pendant l’élévation évite ces reprises.' },
  ],
  steps: [
    { title: 'Implantation et réalisation des fondations ou murs', text: 'Tracé de l’ouvrage sur le terrain, puis exécution des premiers éléments porteurs.' },
    { title: 'Élévation maçonnée conforme aux plans', text: 'Montage des murs, poteaux et ouvrages de soubassement.' },
    { title: 'Contrôle des niveaux, aplombs et dimensions', text: 'Vérification continue pour garantir la régularité de la structure.' },
  ],
  benefits: [
    'Un savoir-faire dédié à la maçonnerie et aux ouvrages de structure.',
    'Une exécution conforme aux plans d’exécution.',
    'Un contrôle constant des niveaux, aplombs et dimensions.',
    'Une coordination avec les autres métiers du chantier (ferraillage, plomberie, électricité, menuiserie).',
    zoneBenefit,
  ],
  faqHeading: 'Questions fréquentes sur la maçonnerie',
  faq: [
    { q: 'Que fait un maçon ?', a: 'Il élève les murs, les poteaux et les ouvrages de soubassement d’un bâtiment, à partir des plans d’exécution. Il contrôle les niveaux, les aplombs et les dimensions tout au long des travaux.' },
    { q: 'Quelle est la différence entre maçonnerie et ferraillage ?', a: 'Le maçon construit les murs et les ouvrages de structure. Le ferrailleur façonne et pose les armatures en acier des éléments en béton armé. Les deux métiers travaillent ensemble, le ferraillage précédant le coulage du béton.' },
    { q: 'Pourquoi respecter les plans d’exécution ?', a: 'Les plans fixent les dimensions, les positions et les dispositions de l’ouvrage. Un écart peut affecter la stabilité et compliquer l’intervention des autres corps de métier.' },
    { q: 'Qu’est-ce qu’un soubassement ?', a: 'C’est la partie basse du bâtiment, entre les fondations et l’élévation des murs. Il assure la liaison entre les deux et protège le bas des murs.' },
    horsAbidjanFaq,
    devisFaq('de maçonnerie', 'les plans du projet, le type d’ouvrage'),
  ],
  quoteHeading: 'Demandez votre devis de maçonnerie à Abidjan',
  quoteText: 'Vous avez un projet de construction ? Demandez un devis à ENCACI ou appelez le 07 57 59 68 05.',
};

export const ferronnerieContent: SpecialtyRichContent = {
  h1: 'Ferronnier à Abidjan',
  description: 'ENCACI fabrique et pose les ouvrages métalliques de votre bâtiment à Abidjan et partout en Côte d’Ivoire : garde-corps, grilles de protection, portails et escaliers. Nos ferronniers relèvent les dimensions sur site, fabriquent sur mesure et contrôlent les fixations et les finitions avant livraison.',
  metaDescription: 'Ferronnier à Abidjan : garde-corps, grilles, portails et ouvrages métalliques sur mesure, fabrication, pose et finitions par ENCACI, partout en Côte d’Ivoire.',
  definitionHeading: 'Que fait un ferronnier ?',
  definitionText: 'Le ferronnier conçoit, fabrique et pose des ouvrages en métal : garde-corps, rampes d’escalier, grilles de fenêtres, portails et clôtures. Son travail sécurise le bâtiment tout en participant à son esthétique. Sous le climat chaud et humide d’Abidjan, le choix de l’acier, de la protection anticorrosion et de la peinture détermine la tenue de l’ouvrage dans le temps.',
  tableHeading: 'Quels ouvrages réalise un ferronnier ?',
  tableHeaders: ['Ouvrage', 'Rôle'],
  tableRows: [
    ['Garde-corps et rampes', 'Sécurisent les balcons, terrasses et escaliers'],
    ['Grilles de protection', 'Protègent les fenêtres et les ouvertures'],
    ['Portails et portillons', 'Contrôlent les accès, manuels ou motorisés'],
    ['Escaliers et ouvrages métalliques', 'Assurent la circulation et la structure secondaire'],
  ],
  sections: [
    { title: 'Notre métier de ferronnier', text: 'Nos ferronniers relèvent les dimensions sur site, fabriquent les ouvrages en atelier ou sur chantier, puis les posent et les fixent solidement. Ils règlent les ouvrants et les fermetures, et préparent les surfaces pour la peinture de protection.' },
    { title: 'Pourquoi la protection anticorrosion est-elle essentielle ?', text: 'L’humidité, la pluie et l’air salin près de la lagune attaquent rapidement l’acier non protégé. Un traitement antirouille et une peinture adaptée prolongent la durée de vie des garde-corps, grilles et portails, et limitent les reprises.' },
  ],
  steps: [
    { title: 'Relevé des dimensions et choix des ouvrages', text: 'Mesures prises sur site et définition du modèle, du profilé et des finitions.' },
    { title: 'Fabrication et pose des garde-corps, grilles et portails', text: 'Découpe, soudure et assemblage des pièces, puis fixation sur le support.' },
    { title: 'Réglage des fermetures et contrôle des finitions', text: 'Vérification des fixations, du jeu des ouvrants et de la protection anticorrosion.' },
  ],
  benefits: [
    'Un savoir-faire dédié à la ferronnerie et aux ouvrages métalliques sur mesure.',
    'Des ouvrages adaptés au climat chaud et humide d’Abidjan.',
    'Un contrôle des fixations, des fermetures et des finitions avant livraison.',
    'Une coordination avec les autres métiers du chantier (maçonnerie, peinture, menuiserie, électricité).',
    zoneBenefit,
  ],
  faqHeading: 'Questions fréquentes sur la ferronnerie',
  faq: [
    { q: 'Que fait un ferronnier ?', a: 'Il fabrique et pose des ouvrages métalliques sur mesure : garde-corps, grilles de protection, portails, escaliers et clôtures. Il en assure aussi le réglage et les finitions.' },
    { q: 'Quelle est la différence entre ferronnerie et serrurerie ?', a: 'La ferronnerie concerne la fabrication d’ouvrages en métal, souvent décoratifs ou de sécurité. La serrurerie porte plutôt sur les systèmes de fermeture. Les deux métiers se complètent sur un portail ou une porte de sécurité.' },
    { q: 'Comment protéger un ouvrage métallique de la rouille ?', a: 'Par un traitement antirouille et une peinture adaptée, appliqués sur un support bien préparé. Le climat humide d’Abidjan rend cette protection indispensable.' },
    { q: 'Posez-vous des portails motorisés ?', a: 'Oui, ENCACI fabrique et pose des portails, y compris motorisés, avec réglage des fermetures et des motorisations prévues.' },
    horsAbidjanFaq,
    devisFaq('de ferronnerie', 'le type d’ouvrage, les dimensions'),
  ],
  quoteHeading: 'Demandez votre devis de ferronnerie à Abidjan',
  quoteText: 'Vous avez un projet de garde-corps, de grille ou de portail ? Demandez un devis à ENCACI ou appelez le 07 57 59 68 05.',
};
