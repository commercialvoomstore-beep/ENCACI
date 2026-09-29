import hero from '@/assets/hero.jpg.asset.json';
import logo from '@/assets/logo-main.png.asset.json';
import conception from '@/assets/conception.jpg.asset.json';
import batiment from '@/assets/batiment.jpg.asset.json';
import vrd from '@/assets/vrd.jpg.asset.json';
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
  { title: 'Conception', image: conception.url, intro: 'Des projets imaginés pour durer.', description: 'Conception et construction d’immeubles et de villas pour les particuliers et promoteurs immobiliers. De l’idée à la livraison, nous donnons vie à vos projets clé en main.', number: '01' },
  { title: 'Bâtiment', image: batiment.url, intro: 'La maîtrise de chaque détail.', description: 'Travaux de gros œuvre et de second œuvre : coffrage, ferraillage, bétonnage, corps d’état techniques et architecturaux. Des bâtiments solides, fonctionnels et esthétiques.', number: '02' },
  { title: 'VRD', image: vrd.url, intro: 'Construire aussi les espaces autour.', description: 'Voiries et réseaux divers : terrassement, bordures, pavés, dalots, perrés maçonnés et espaces verts. Des aménagements durables au service de la mobilité.', number: '03' },
  { title: 'Sous-traitance', image: soustraitance.url, intro: 'Un partenaire de confiance sur chantier.', description: 'Travaux de sous-traitance sur les grands projets de bâtiment et de travaux publics. Notre savoir-faire s’adapte à vos délais et à vos exigences.', number: '04' },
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
