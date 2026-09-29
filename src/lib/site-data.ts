import hero from '@/assets/hero.jpg.asset.json';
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

export const images = { hero: hero.url, logo: logo.url, map: map.url, about: about.url };
export const services = [
  {
    title: 'Études et préparation', number: '01', id: 'etudes-et-preparation', image: conception.url,
    intro: 'Sécuriser votre projet dès sa conception.',
    description: 'Nous réalisons les études techniques et réglementaires indispensables pour engager les travaux dans des conditions optimales de sécurité, de coût et de conformité.',
    items: [
      { title: 'Conception architecturale', detail: 'Élaboration des plans 2D et 3D et optimisation des espaces par nos architectes.' },
      { title: 'Étude de structure (béton armé)', detail: 'Dimensionnement des ouvrages en béton armé par nos ingénieurs structure.' },
      { title: 'Obtention du permis de construire', detail: 'Constitution et suivi du dossier auprès des administrations compétentes.' },
    ],
  },
  {
    title: 'Le gros œuvre', number: '02', id: 'gros-oeuvre', image: batiment.url,
    intro: 'Une structure solide et durable.',
    description: 'Nous réalisons l’ossature de l’ouvrage jusqu’à sa mise hors d’eau et hors d’air, dans le strict respect des règles de l’art.',
    items: [
      { title: 'Aménagement du terrain (terrassement)', detail: 'Débroussaillage, dessouchage, nivellement et exécution des fouilles.' },
      { title: 'Fondations', detail: 'Béton de propreté, mise en place des armatures et coulage des semelles.' },
      { title: 'Soubassement et dallage', detail: 'Maçonnerie de soubassement, remblai compacté, film anti-humidité et dallage.' },
      { title: 'Élévation des murs (maçonnerie)', detail: 'Élévation des murs, poteaux, poutres et dalles d’étage.' },
      { title: 'Charpente et couverture', detail: 'Charpente bois ou métallique, couverture en tôles, tuiles ou toiture-terrasse étanchée.' },
      { title: 'Menuiserie extérieure', detail: 'Fourniture et pose de portes, fenêtres et baies vitrées en aluminium, PVC ou bois.' },
    ],
  },
  {
    title: 'Le second œuvre', number: '03', id: 'second-oeuvre', image: soustraitance.url,
    intro: 'Des installations techniques fiables.',
    description: 'Nous mettons en œuvre les réseaux et aménagements intérieurs qui assurent le confort et la sécurité des occupants.',
    items: [
      { title: 'Distribution intérieure (cloisonnement)', detail: 'Cloisons en maçonnerie ou en plaques de plâtre.' },
      { title: 'Plomberie', detail: 'Réseaux d’alimentation en eau, d’évacuation des eaux usées et équipements sanitaires.' },
      { title: 'Électricité', detail: 'Installation électrique complète aux normes, du réseau de gaines au tableau de distribution.' },
      { title: 'Climatisation et ventilation (CVC)', detail: 'Pré-installation des liaisons frigorifiques et des évacuations de condensats.' },
    ],
  },
  {
    title: 'Les finitions', number: '04', id: 'finitions', image: about.url,
    intro: 'Une exécution soignée, jusqu’au moindre détail.',
    description: 'Nous assurons des finitions de qualité qui valorisent durablement votre bien.',
    items: [
      { title: 'Crépissage et enduits', detail: 'Enduits intérieurs et extérieurs au mortier de ciment ou au plâtre.' },
      { title: 'Revêtements des sols et murs', detail: 'Pose de carrelage, marbre, parquet et faïence.' },
      { title: 'Peinture', detail: 'Travaux de peinture intérieure et extérieure, de l’impression à la finition décorative.' },
      { title: 'Appareillage final', detail: 'Pose de l’appareillage électrique et des équipements sanitaires.' },
      { title: 'Menuiserie intérieure', detail: 'Pose des portes intérieures, placards et garde-corps.' },
    ],
  },
  {
    title: 'Aménagement et décoration', number: '05', id: 'amenagement-et-decoration', image: conception.url,
    intro: 'Un ouvrage livré clés en main.',
    description: 'Nos architectes d’intérieur et paysagistes conçoivent des espaces fonctionnels et élégants, prêts à vivre.',
    items: [
      { title: 'Agencement de cuisine et dressing', detail: 'Conception, fabrication et installation sur mesure de cuisines, plans de travail et rangements.' },
      { title: 'Aménagement intérieur (décoration)', detail: 'Faux-plafonds, habillages muraux et décoration conçus par nos architectes d’intérieur.' },
      { title: 'Aménagement extérieur (paysagisme)', detail: 'Pavage, espaces verts, clôtures, portails et éclairage extérieur.' },
      { title: 'Ameublement et décoration finale', detail: 'Sélection et installation du mobilier, des textiles et des luminaires.' },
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
  { country: 'Côte d’Ivoire', city: 'Abidjan', address: 'Angré 9ème tranche, Immeuble Cube, rond-point CNPS', phones: [{ label: '01 00 95 95 95', href: '+2250100959595' }] },
  { country: 'Sénégal', city: 'Dakar', address: 'Résidence PLANTA Point E, Rue PE 36X Rue 1', phones: [{ label: '01 00 95 95 95', href: '+2250100959595' }] },
];

