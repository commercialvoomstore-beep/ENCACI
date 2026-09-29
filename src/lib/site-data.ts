import hero from '@/assets/hero-ecaci.jpg';
import templateHero from '@/assets/ecaci-template-hero.jpg';
import logoPng from '@/assets/ecaci-logo.png';
const logo = { url: logoPng };
import conception from '@/assets/conception.jpg.asset.json';
import batiment from '@/assets/batiment.jpg.asset.json';
import soustraitance from '@/assets/soustraitance.jpg.asset.json';
import bouna from '@/assets/bouna.jpg.asset.json';
import akwaba from '@/assets/akwaba.jpg.asset.json';
import b5 from '@/assets/b5.jpg.asset.json';
import mina from '@/assets/mina.jpg.asset.json';
import alma from '@/assets/alma.jpg.asset.json';
import cube from '@/assets/cube.jpg.asset.json';
import map from '@/assets/map.png.asset.json';
import about from '@/assets/about.jpg.asset.json';
import vrd from '@/assets/vrd.jpg.asset.json';

export const images = { hero: templateHero, logo: logo.url, map: map.url, about: about.url };
export const services = [
  {
    title: 'Études et préparation', number: '01', id: 'etudes-et-preparation', image: conception.url,
    intro: 'Sécuriser votre projet dès sa conception.',
    description: 'Avant le démarrage du chantier, nous transformons votre besoin en un projet défini et réalisable. Plans architecturaux, étude de structure et préparation du dossier de permis de construire permettent d’anticiper les contraintes du terrain, de préciser les choix techniques et de préparer chaque étape des travaux.',
    items: [
      { id: 'conception-architecturale', title: 'Conception architecturale', detail: 'Élaboration des plans 2D et 3D et optimisation des espaces par nos architectes.', image: conception.url, scope: ['Analyse du programme et des contraintes du site', 'Plans d’esquisse, d’avant-projet et d’exécution', 'Modélisation 3D et optimisation fonctionnelle des espaces'] },
      { id: 'etude-structure-beton-arme', title: 'Étude de structure (béton armé)', detail: 'Dimensionnement des ouvrages en béton armé par nos ingénieurs structure.', image: b5.url, scope: ['Descente de charges et notes de calcul', 'Dimensionnement des fondations et éléments porteurs', 'Plans de coffrage et de ferraillage exploitables sur chantier'] },
      { id: 'permis-de-construire', title: 'Obtention du permis de construire', detail: 'Constitution et suivi du dossier auprès des administrations compétentes.', image: cube.url, scope: ['Vérification de la conformité du projet', 'Préparation des pièces graphiques et administratives', 'Dépôt et suivi du dossier jusqu’à son instruction'] },
    ],
  },
  {
    title: 'Le gros œuvre', number: '02', id: 'gros-oeuvre', image: batiment.url,
    intro: 'Une structure solide et durable.',
    description: 'Du terrassement à la couverture, le gros œuvre donne sa forme et sa stabilité au bâtiment. Nous coordonnons les fondations, le soubassement, le dallage, l’élévation des murs, la charpente et les menuiseries extérieures en tenant compte des plans d’exécution et des caractéristiques du site.',
    items: [
      { id: 'terrassement', title: 'Aménagement du terrain (terrassement)', detail: 'Débroussaillage, dessouchage, nivellement et exécution des fouilles.', image: vrd.url, scope: ['Préparation et nettoyage de l’emprise', 'Décapage, déblai, remblai et nivellement', 'Ouverture des fouilles selon les plans d’exécution'] },
      { id: 'fondations', title: 'Fondations', detail: 'Béton de propreté, mise en place des armatures et coulage des semelles.', image: bouna.url, scope: ['Implantation précise des axes de l’ouvrage', 'Ferraillage et coffrage suivant l’étude structure', 'Coulage et contrôle du béton des fondations'] },
      { id: 'soubassement-et-dallage', title: 'Soubassement et dallage', detail: 'Maçonnerie de soubassement, remblai compacté, film anti-humidité et dallage.', image: batiment.url, scope: ['Réalisation des murs de soubassement', 'Remblaiement par couches et compactage contrôlé', 'Protection contre l’humidité et coulage du dallage'] },
      { id: 'elevation-des-murs', title: 'Élévation des murs (maçonnerie)', detail: 'Élévation des murs, poteaux, poutres et dalles d’étage.', image: alma.url, scope: ['Maçonnerie de remplissage conforme aux plans', 'Réalisation des poteaux, poutres et chaînages', 'Contrôle permanent des niveaux, aplombs et dimensions'] },
      { id: 'charpente-et-couverture', title: 'Charpente et couverture', detail: 'Charpente bois ou métallique, couverture en tôles, tuiles ou toiture-terrasse étanchée.', image: akwaba.url, scope: ['Étude et montage de la structure porteuse', 'Pose de la couverture et de ses accessoires', 'Traitement de l’étanchéité et évacuation des eaux pluviales'] },
      { id: 'menuiserie-exterieure', title: 'Menuiserie extérieure', detail: 'Fourniture et pose de portes, fenêtres et baies vitrées en aluminium, PVC ou bois.', image: cube.url, scope: ['Prise de mesures et fabrication sur mesure', 'Pose de portes, fenêtres et baies vitrées', 'Réglage des ouvrants et contrôle de l’étanchéité'] },
    ],
  },
  {
    title: 'Le second œuvre', number: '03', id: 'second-oeuvre', image: soustraitance.url,
    intro: 'Des installations techniques fiables.',
    description: 'Le second œuvre rend les espaces fonctionnels et adaptés à leurs futurs usages. Nous intervenons sur la distribution intérieure, la plomberie, l’électricité ainsi que la climatisation et la ventilation, avec une attention particulière aux interfaces entre les différents réseaux et aux finitions à venir.',
    items: [
      { id: 'cloisonnement', title: 'Distribution intérieure (cloisonnement)', detail: 'Cloisons en maçonnerie ou en plaques de plâtre.', image: soustraitance.url, scope: ['Traçage des distributions selon les plans', 'Montage de cloisons maçonnées ou légères', 'Traitement acoustique et préparation des supports'] },
      { id: 'plomberie', title: 'Plomberie', detail: 'Réseaux d’alimentation en eau, d’évacuation des eaux usées et équipements sanitaires.', image: vrd.url, scope: ['Distribution d’eau froide et d’eau chaude', 'Réseaux d’évacuation et traitement des pentes', 'Essais d’étanchéité avant pose des équipements'] },
      { id: 'electricite', title: 'Électricité', detail: 'Installation électrique complète aux normes, du réseau de gaines au tableau de distribution.', image: b5.url, scope: ['Étude et implantation des circuits', 'Pose des gaines, câbles et tableaux de protection', 'Contrôle des installations avant mise en service'] },
      { id: 'climatisation-et-ventilation', title: 'Climatisation et ventilation (CVC)', detail: 'Pré-installation des liaisons frigorifiques et des évacuations de condensats.', image: cube.url, scope: ['Dimensionnement selon les volumes à traiter', 'Pré-installation des réseaux et évacuations', 'Pose, réglage et essais des équipements'] },
    ],
  },
  {
    title: 'Les finitions', number: '04', id: 'finitions', image: about.url,
    intro: 'Une exécution soignée, jusqu’au moindre détail.',
    description: 'Les finitions donnent au bâtiment son aspect final et contribuent au confort quotidien. Enduits, revêtements, peinture, appareillage et menuiseries intérieures sont pensés ensemble pour assurer la cohérence des matériaux, la qualité des raccords et la bonne utilisation des espaces.',
    items: [
      { id: 'crepissage-et-enduits', title: 'Crépissage et enduits', detail: 'Enduits intérieurs et extérieurs au mortier de ciment ou au plâtre.', image: about.url, scope: ['Préparation et nettoyage des supports', 'Application régulière des enduits intérieurs et extérieurs', 'Dressage des surfaces avant revêtement ou peinture'] },
      { id: 'revetements-sols-et-murs', title: 'Revêtements des sols et murs', detail: 'Pose de carrelage, marbre, parquet et faïence.', image: mina.url, scope: ['Calepinage et préparation des supports', 'Pose précise des revêtements sélectionnés', 'Traitement des joints, plinthes et points singuliers'] },
      { id: 'peinture', title: 'Peinture', detail: 'Travaux de peinture intérieure et extérieure, de l’impression à la finition décorative.', image: alma.url, scope: ['Préparation, rebouchage et ponçage des surfaces', 'Application des couches d’impression et de finition', 'Contrôle des teintes et de l’uniformité du rendu'] },
      { id: 'appareillage-final', title: 'Appareillage final', detail: 'Pose de l’appareillage électrique et des équipements sanitaires.', image: b5.url, scope: ['Pose des prises, interrupteurs et luminaires', 'Installation des sanitaires et robinetteries', 'Essais fonctionnels et réglages de fin de chantier'] },
      { id: 'menuiserie-interieure', title: 'Menuiserie intérieure', detail: 'Pose des portes intérieures, placards et garde-corps.', image: cube.url, scope: ['Fabrication ou sélection des ouvrages', 'Pose soignée des portes, placards et garde-corps', 'Réglage des quincailleries et contrôle des finitions'] },
    ],
  },
  {
    title: 'Aménagement et décoration', number: '05', id: 'amenagement-et-decoration', image: conception.url,
    intro: 'Un ouvrage livré clés en main.',
    description: 'L’aménagement prolonge la construction jusque dans les usages du quotidien. Nous étudions l’agencement des cuisines et dressings, l’organisation et la décoration des espaces intérieurs, les abords extérieurs et le mobilier afin de créer un ensemble cohérent avec votre projet.',
    items: [
      { id: 'cuisine-et-dressing', title: 'Agencement de cuisine et dressing', detail: 'Conception, fabrication et installation sur mesure de cuisines, plans de travail et rangements.', image: mina.url, scope: ['Étude des usages et relevé précis des dimensions', 'Conception des rangements et choix des matériaux', 'Fabrication, pose et réglage des équipements'] },
      { id: 'amenagement-interieur', title: 'Aménagement intérieur (décoration)', detail: 'Faux-plafonds, habillages muraux et décoration conçus par nos architectes d’intérieur.', image: conception.url, scope: ['Définition d’une identité esthétique cohérente', 'Conception des faux-plafonds et habillages', 'Coordination des matières, couleurs et éclairages'] },
      { id: 'amenagement-exterieur', title: 'Aménagement extérieur (paysagisme)', detail: 'Pavage, espaces verts, clôtures, portails et éclairage extérieur.', image: vrd.url, scope: ['Organisation des circulations et espaces de détente', 'Réalisation des revêtements, clôtures et portails', 'Mise en valeur paysagère et éclairage extérieur'] },
      { id: 'ameublement-et-decoration-finale', title: 'Ameublement et décoration finale', detail: 'Sélection et installation du mobilier, des textiles et des luminaires.', image: about.url, scope: ['Sélection d’un mobilier adapté aux volumes', 'Coordination des textiles, luminaires et accessoires', 'Installation finale et mise en scène des espaces'] },
    ],
  },
];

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
  { title: 'Camps sécurisés de Bouna', detail: 'Construction de camps sécurisés, centres de transfèrement et magasins à Bouna', client: 'Ministère de la Défense', image: bouna.url, category: 'Équipement public' },
  { title: 'Tour Akwaba', detail: 'Maçonnerie, escaliers préfabriqués, cloisonnement et faux plafonds d’une tour R+16 à Marcory', client: 'PN CI', image: akwaba.url, category: 'Bâtiment' },
  { title: 'Immeuble B5', detail: 'Construction tous corps d’état d’un immeuble R+6 de bureaux administratifs à Cocody', client: 'Particulier', image: b5.url, category: 'Bâtiment' },
  { title: 'Immeuble Mina', detail: 'Construction tous corps d’état d’un immeuble R+2 avec sous-sol à Cocody', client: 'Particulier', image: mina.url, category: 'Résidentiel' },
  { title: 'Immeuble Alma', detail: 'Construction tous corps d’état d’un immeuble R+7 à Cocody', client: 'Particulier', image: alma.url, category: 'Résidentiel' },
  { title: 'Immeuble Cube', detail: 'Construction tous corps d’état d’un immeuble R+5 à Cocody', client: 'Particulier', image: cube.url, category: 'Résidentiel' },
];
export const offices = [
  { country: 'Côte d’Ivoire', city: 'Abidjan', address: 'Angré Star 14, Abidjan', phones: [{ label: '01 00 95 95 95', href: '+2250100959595' }] },
];

