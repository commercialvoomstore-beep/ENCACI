import { rentalCatalog } from './location-catalog';
import { rentalPages } from './location-pages';
import terrassier from '@/assets/specialty-terrassier.jpg';
import paveur from '@/assets/specialty-paveur-vrd.jpg';
import extVrd from '@/assets/exterieur-vrd-service.png';
import structure from '@/assets/ecaci-structure.jpg';
import echafaudage from '@/assets/location-echafaudage.jpg';
import betonnier from '@/assets/specialty-betonnier.jpg';
import coffreur from '@/assets/coffreur-boiseur-specialty.jpg';
import maconnerie from '@/assets/maconnerie-specialty.jpg';
import electricite from '@/assets/electricite-specialty.jpg';
import plomberie from '@/assets/plomberie-specialty.jpg';
import geometre from '@/assets/specialty-geometre-topographe.jpg';
import soudeur from '@/assets/specialty-soudeur-metallier.jpg';
import peinture from '@/assets/peinture-specialty.png';
import technical from '@/assets/ecaci-technical.jpg';

const familyImages: string[] = [terrassier, paveur, extVrd, structure, echafaudage, betonnier, coffreur, maconnerie, electricite, plomberie, geometre, soudeur, peinture, technical];

export type RentalItem = {
  slug: string; familySlug: string; familyShort: string; familyN: number;
  name: string; subject: string; detail: string; image: string; alt: string;
  title: string; metaDescription: string; summary: string;
};

const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const used = new Set<string>();
export const rentalItems: RentalItem[] = rentalCatalog.flatMap(c => c.items.map(([name, detail]) => {
  const page = rentalPages[c.n - 1]!;
  const subject = name.replace(/^Location d(e |’)/, '');
  let slug = slugify(subject).slice(0, 70).replace(/-+$/, '');
  while (used.has(`${page.slug}/${slug}`)) slug += '-2';
  used.add(`${page.slug}/${slug}`);
  const withCity = `${name} à Abidjan | ENCACI`;
  const title = withCity.length <= 60 ? withCity : `${name} | ENCACI`.length <= 60 ? `${name} | ENCACI` : name.slice(0, 60);
  const tail = 'Pour toute demande de prix, contactez-nous.';
  let metaDescription = detail ? `Matériel professionnel (${detail}) pour vos chantiers en Côte d’Ivoire, famille ${page.short.toLowerCase()}. ${tail}` : `Matériel professionnel de la famille ${page.short.toLowerCase()} pour vos chantiers en Côte d’Ivoire. ${tail}`;
  if (metaDescription.length > 160) metaDescription = detail ? `Matériel professionnel (${detail}) pour vos chantiers en Côte d’Ivoire. ${tail}` : `Matériel professionnel pour vos chantiers en Côte d’Ivoire. ${tail}`;
  if (metaDescription.length > 160) metaDescription = `Matériel professionnel pour vos chantiers en Côte d’Ivoire. ${tail}`;
  return {
    slug, familySlug: page.slug, familyShort: page.short, familyN: c.n, name, subject, detail,
    image: familyImages[c.n - 1]!, alt: `${name} à Abidjan : ${page.short.toLowerCase()} pour chantiers`,
    title, metaDescription,
    summary: detail ? `${cap(detail)}.` : `${page.short}.`,
  };
}));

export const findRentalItem = (familySlug: string, slug: string) => rentalItems.find(i => i.familySlug === familySlug && i.slug === slug);
