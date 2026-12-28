import { rentalCatalog } from './location-catalog';
import { rentalPages } from './location-pages';
import { rentalDetails } from './location-details';
const terrassier = '/assets/specialty-terrassier.jpg';
const paveur = '/assets/specialty-paveur-vrd.jpg';
const extVrd = '/assets/exterieur-vrd-service.png';
const structure = '/assets/ecaci-structure.jpg';
const echafaudage = '/assets/location-echafaudage.jpg';
const betonnier = '/assets/specialty-betonnier.jpg';
const coffreur = '/assets/coffreur-boiseur-specialty.jpg';
const maconnerie = '/assets/maconnerie-specialty.jpg';
const electricite = '/assets/electricite-specialty.jpg';
const plomberie = '/assets/plomberie-specialty.jpg';
const geometre = '/assets/specialty-geometre-topographe.jpg';
const soudeur = '/assets/specialty-soudeur-metallier.jpg';
const peinture = '/assets/peinture-specialty.png';
const technical = '/assets/ecaci-technical.jpg';

const chargeuseImg = '/assets/location-chargeuse.jpg';
const pelleImg = '/assets/location-pelle-hydraulique.jpg';
const miniPelleImg = '/assets/location-mini-pelle.jpg';
const tractopelleImg = '/assets/location-tractopelle.jpg';
const chargeusePneusImg = '/assets/location-chargeuse-pneus.jpg';
const niveleuseImg = '/assets/location-niveleuse.jpg';
const trancheuseImg = '/assets/location-trancheuse.jpg';
const tombereauImg = '/assets/location-tombereau.jpg';
const dumperImg = '/assets/location-dumper.jpg';
const miniDumperImg = '/assets/location-mini-dumper.jpg';
const foreuseImg = '/assets/location-foreuse.jpg';
const tariereImg = '/assets/location-tariere.jpg';
const tandemImg = '/assets/location-rouleau-tandem.jpg';
const pilonneuseImg = '/assets/location-pilonneuse.jpg';
const plaqueImg = '/assets/location-plaque-vibrante.jpg';
const rouleauImg = '/assets/location-rouleau-monocylindre.jpg';

// Photos propres à un équipement (clé : famille/équipement).
const itemImages: Record<string, { src: string; alt: string }> = {
  'compactage-vrd/pilonneuse': { src: pilonneuseImg, alt: 'Pilonneuse à essence avec guidon turquoise et semelle noire, compacteur manuel disponible à la location à Abidjan' },
  'compactage-vrd/plaque-vibrante': { src: plaqueImg, alt: 'Plaque vibrante à moteur essence et semelle bleue compactant du gravier le long d’une bordure, disponible à la location à Abidjan' },
  'compactage-vrd/rouleau-tandem': { src: tandemImg, alt: 'Rouleau tandem orange à deux cylindres et cabine vitrée, compacteur disponible à la location à Abidjan' },
  'compactage-vrd/rouleau-compresseur-monocylindre': { src: rouleauImg, alt: 'Rouleau compresseur monocylindre jaune à cabine, compactant un sol en terre sur un chantier, disponible à la location à Abidjan' },
  'engins-terrassement/tariere-hydraulique': { src: tariereImg, alt: 'Tarière hydraulique à grande vis hélicoïdale montée sur un engin jaune, forant le sol d’un terrain à Abidjan, disponible à la location' },
  'engins-terrassement/foreuse': { src: foreuseImg, alt: 'Foreuse sur chenilles forant un pieu dans la terre rouge d’un chantier, disponible à la location à Abidjan' },
  'engins-terrassement/mini-dumper-sur-chenilles': { src: miniDumperImg, alt: 'Dumper jaune à benne basculante, matériel de transport de terres disponible à la location à Abidjan' },
  'engins-terrassement/dumper': { src: dumperImg, alt: 'Dumper jaune à benne basculante sur un chantier, disponible à la location à Abidjan' },
  'engins-terrassement/tombereau': { src: tombereauImg, alt: 'Tombereau articulé jaune chargé de terre par une pelle dans une carrière, disponible à la location à Abidjan' },
  'engins-terrassement/trancheuse-de-sol': { src: trancheuseImg, alt: 'Trancheuse de sol à chaîne creusant une tranchée étroite pour réseaux enterrés, disponible à la location à Abidjan' },
  'engins-terrassement/niveleuse': { src: niveleuseImg, alt: 'Niveleuse jaune et noire avec lame, disponible à la location pour préparer une plateforme à Abidjan' },
  'engins-terrassement/chargeuse-sur-pneus': { src: chargeusePneusImg, alt: 'Engins de chantier sur pneus avec fourches, disponibles à la location pour un chantier à Abidjan' },
  'engins-terrassement/tractopelle': { src: tractopelleImg, alt: 'Tractopelle jaune avec chargeur frontal et pelle arrière, disponible à la location pour un chantier à Abidjan' },
  'engins-terrassement/mini-pelle': { src: miniPelleImg, alt: 'Mini-pelle jaune sur chenilles avec lame et godets, prête à la location pour un chantier à Abidjan' },
  'engins-terrassement/pelle-hydraulique': { src: pelleImg, alt: 'Pelle hydraulique sur chenilles chargeant de la terre rouge dans une fouille sur un chantier à Abidjan' },
  'engins-terrassement/bulldozer': { src: chargeuseImg, alt: 'Engin de terrassement jaune sur un terrain de chantier à Abidjan, disponible à la location avec bulldozer' },
};

const metaOverrides: Record<string, { title: string; description: string }> = {
  'transport-logistique-chantier/camion': { title: 'Location de camion à Abidjan : demandez votre prix', description: 'Benne, plateau ou citerne, avec ou sans chauffeur : le bon camion pour votre chantier. Appelez-nous, demandez votre prix dès maintenant !' },
  'transport-logistique-chantier/camion-grue': { title: 'Location de camion-grue à Abidjan : prix sur demande', description: 'Chargez et déchargez sans engin de levage séparé : camion à bras de grue disponible. Appelez-nous, demandez votre prix dès maintenant !' },
};

const familyImages: string[] = [terrassier, paveur, extVrd, structure, echafaudage, betonnier, coffreur, maconnerie, electricite, plomberie, geometre, soudeur, peinture, technical];

export type RentalItem = {
  slug: string; familySlug: string; familyShort: string; familyN: number;
  name: string; subject: string; detail: string; image: string; alt: string;
  title: string; metaDescription: string; summary: string; use: string; check: string;
};

const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const used = new Set<string>();
let idx = -1;
export const rentalItems: RentalItem[] = rentalCatalog.flatMap(c => c.items.map(([name, detail]) => {
  idx += 1; const [use, check] = rentalDetails[idx]!;
  const page = rentalPages[c.n - 1]!;
  const subject = name.replace(/^Location d(e |’)/, '');
  let slug = slugify(subject).slice(0, 70).replace(/-+$/, '');
  while (used.has(`${page.slug}/${slug}`)) slug += '-2';
  used.add(`${page.slug}/${slug}`);
  const withCity = `${name} à Abidjan | ENCACI`;
  const title = withCity.length <= 60 ? withCity : `${name} | ENCACI`.length <= 60 ? `${name} | ENCACI` : name.slice(0, 60);
  const extra = detail ? ` (${detail})` : '';
  const lead = use.replace(/\.$/, '');
  const first = lead.split(/,| et /)[0]!;
  const tails = [' Pour toute demande de prix, contactez-nous !', ' Demandez votre prix dès maintenant !', ' Contactez-nous !'];
  let metaDescription = '';
  for (const t of tails) { if (`${lead}.${t}`.length <= 160) { metaDescription = `${lead}.${t}`; break; } }
  if (!metaDescription) metaDescription = `${first}. Pour toute demande de prix, contactez-nous !`;
  const o = metaOverrides[`${page.slug}/${slug}`];
  return {
    slug, familySlug: page.slug, familyShort: page.short, familyN: c.n, name, subject, detail,
    image: itemImages[`${page.slug}/${slug}`]?.src ?? familyImages[c.n - 1]!, alt: itemImages[`${page.slug}/${slug}`]?.alt ?? `${name} à Abidjan : ${page.short.toLowerCase()} pour chantiers`,
    title: o?.title ?? title, metaDescription: o?.description ?? metaDescription, use, check,
    summary: detail ? `${cap(detail)}.` : `${page.short}.`,
  };
}));

export const findRentalItem = (familySlug: string, slug: string) => rentalItems.find(i => i.familySlug === familySlug && i.slug === slug);
