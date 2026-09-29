import hero from '@/assets/hero.jpg.asset.json';
import logo from '@/assets/logo-main.png.asset.json';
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

export const images = { hero: hero.url, logo: logo.url, map: map.url, about: about.url };
export const services = [
  {
    title: 'Études et préparation', number: '01', id: 'etudes-et-preparation', image: conception.url,
    intro: 'Des plans solides avant le premier coup de pelle.',
    description: 'La conception architecturale, l’étude de structure et les démarches administratives posent les bases de votre projet.',
    items: [
      { title: 'Conception architecturale', detail: 'Dessin des plans 2D/3D et distribution des pièces par un architecte.' },
      { title: 'Étude de structure (béton armé)', detail: 'Calcul du ferraillage et de l’épaisseur du béton par un ingénieur en bâtiment.' },
      { title: 'Obtention du permis de construire', detail: 'Démarches administratives auprès des autorités urbaines.' },
    ],
  },
  {
    title: 'Le gros œuvre', number: '02', id: 'gros-oeuvre', image: batiment.url,
    intro: 'La structure forte de votre bâtiment.',
    description: 'Cette phase bâtit le squelette de la maison pour la mettre hors d’eau et hors d’air.',
    items: [
      { title: 'Aménagement du terrain (terrassement)', detail: 'Nettoyage, dessouchage des arbres, nivellement du sol et fouilles (creusement des tranchées).' },
      { title: 'Fondations', detail: 'Coulage du béton de propreté, pose du ferraillage et coulage des fondations (semelles).' },
      { title: 'Soubassement et dallage', detail: 'Élévation des premiers parpaings, remblaiement, pose du film polyane (anti-humidité) et coulage de la dalle de sol.' },
      { title: 'Élévation des murs (maçonnerie)', detail: 'Montage des murs extérieurs, des poteaux, des poutres et coulage de la dalle supérieure (si maison à étage).' },
      { title: 'Charpente et couverture', detail: 'Pose de la structure du toit (bois ou métal) et installation de la couverture (tôles, tuiles ou étanchéité de dalle).' },
      { title: 'Menuiserie extérieure', detail: 'Installation des portes extérieures, des fenêtres et des baies vitrées (aluminium, PVC ou bois).' },
    ],
  },
  {
    title: 'Le second œuvre', number: '03', id: 'second-oeuvre', image: soustraitance.url,
    intro: 'Les réseaux et les cloisons qui apportent le confort.',
    description: 'Cette phase apporte le confort technique à l’intérieur de la structure.',
    items: [
      { title: 'Distribution intérieure (cloisonnement)', detail: 'Séparation des pièces avec des briques ou des plaques de plâtre (Placo).' },
      { title: 'Plomberie', detail: 'Pose des tuyaux d’arrivée d’eau, des systèmes d’évacuation des eaux usées et des colonnes de douche.' },
      { title: 'Électricité', detail: 'Saignées dans les murs, passage des gaines, tirage des câbles et pose du tableau électrique de distribution.' },
      { title: 'Climatisation et ventilation (CVC)', detail: 'Pose des lignes de cuivre et des évacuations pour les futurs climatiseurs.' },
    ],
  },
  {
    title: 'Les finitions', number: '04', id: 'finitions', image: about.url,
    intro: 'L’habillage du bâtiment, jusque dans les détails.',
    description: 'C’est l’étape où la maison devient propre et lisse.',
    items: [
      { title: 'Crépissage et enduits', detail: 'Application du mortier de ciment ou de plâtre sur les murs pour masquer les briques.' },
      { title: 'Revêtements des sols et murs', detail: 'Pose du carrelage, du marbre, du parquet et de la faïence dans la cuisine et les douches.' },
      { title: 'Peinture', detail: 'Application des couches d’impression (sous-couche) puis de la peinture décorative (intérieure et extérieure).' },
      { title: 'Appareillage final', detail: 'Installation des prises, interrupteurs, spots, WC, lavabos, baignoires et robinets.' },
      { title: 'Menuiserie intérieure', detail: 'Pose des portes de chambres, des placards et des garde-corps d’escaliers.' },
    ],
  },
  {
    title: 'Aménagement et décoration', number: '05', id: 'amenagement-et-decoration', image: conception.url,
    intro: 'Le clé en main, fonctionnel et esthétique.',
    description: 'Une fois la maison construite, les spécialistes de l’aménagement interviennent pour la rendre fonctionnelle et esthétique.',
    items: [
      { title: 'Agencement de cuisine et dressing', detail: 'Conception sur mesure, fabrication et pose des meubles de cuisine, plan de travail (granit/quartz) et placards de rangement.' },
      { title: 'Aménagement intérieur (décoration)', detail: 'Pose de faux-plafonds lumineux (staff/Placo), habillage mural (papier peint, tasseaux de bois, staff 3D) par un architecte d’intérieur.' },
      { title: 'Aménagement extérieur (paysagisme)', detail: 'Aménagement de la cour, pose de pavés, création d’un jardin (gazon, plantes), installation de la barrière, du portail (manuel ou automatique) et de l’éclairage extérieur.' },
      { title: 'Ameublement et décoration finale', detail: 'Installation des rideaux, meubles (canapés, lits, tables) et luminaires décoratifs (lustres).' },
    ],
  },
];
export const projects = [
  { title: 'Camps sécurisés de Bouna', detail: 'Construction de camps sécurisés, centres de transfèrement et magasins à Bouna', client: 'Ministère de la Défense', image: bouna.url, category: 'Équipement public' },
  { title: 'Tour Akwaba', detail: 'Maçonnerie, escaliers préfabriqués, cloisonnement et faux plafonds d’une tour R+16 à Marcory', client: 'PN CI', image: akwaba.url, category: 'Bâtiment' },
  { title: 'Immeuble B5', detail: 'Construction tous corps d’état d’un immeuble R+6 de bureaux administratifs à Cocody', client: 'Particulier', image: b5.url, category: 'Bâtiment' },
  { title: 'Immeuble Mina', detail: 'Construction tous corps d’état d’un immeuble R+2 avec sous-sol à Cocody', client: 'Particulier', image: mina.url, category: 'Résidentiel' },
  { title: 'Immeuble Alma', detail: 'Construction tous corps d’état d’un immeuble R+7 à Cocody', client: 'Particulier', image: alma.url, category: 'Résidentiel' },
  { title: 'Immeuble Cube', detail: 'Construction tous corps d’état d’un immeuble R+5 à Cocody', client: 'Particulier', image: cube.url, category: 'Résidentiel' },
];
export const offices = [
  { country: 'Côte d’Ivoire', city: 'Abidjan', address: 'Angré 9ème tranche, Immeuble Cube, rond-point CNPS', phones: [{ label: '+225 27 22 23 39 18', href: '+2252722233918' }] },
  { country: 'Sénégal', city: 'Dakar', address: 'Résidence PLANTA Point E, Rue PE 36X Rue 1', phones: [{ label: '+221 33 856 55 00', href: '+221338565500' }, { label: '+221 78 927 18 19', href: '+221789271819' }] },
];
