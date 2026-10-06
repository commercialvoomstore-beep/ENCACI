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
