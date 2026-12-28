import { createFileRoute, Link } from '@/compat/router';
import { Home } from './home-client';
import { ArrowRight, ArrowUpRight, Building2, DraftingCompass, LayoutGrid, MapPin, Phone, Ruler, HardHat, Paintbrush, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { images, serviceCount, services } from '@/lib/site-data';
const heroSlide2 = '/assets/ecaci-hero-slide-2.jpg';
const heroSlide3 = '/assets/ecaci-hero-slide-3.jpg';

const heroSlides = [
  {
    src: images.hero, alt: 'Professionnels du bâtiment sur un chantier en Côte d’Ivoire', position: 'object-[72%_center] md:object-center',
    title: 'Construction et aménagement en Côte d’Ivoire',
    text: 'De l’étude de votre projet aux derniers aménagements, ENCACI vous accompagne à chaque étape de vos travaux.',
  },
  {
    src: heroSlide2, alt: 'Ouvriers maçons en gilets de sécurité sur une construction résidentielle à Abidjan', position: 'object-[55%_center] md:object-center',
    title: 'Un chantier maîtrisé, du terrain à la structure.',
    text: 'Terrassement, fondations, élévation des murs et couverture : nous conduisons le gros œuvre dans le respect des plans et des délais.',
  },
  {
    src: heroSlide3, alt: 'Ingénieurs d’ENCACI étudiant les plans d’un ouvrage à Abidjan', position: 'object-[67%_center] md:object-center',
    title: 'Des études précises pour des projets réalisables.',
    text: 'Plans architecturaux, notes de calcul et dossiers administratifs : chaque décision technique est anticipée avant le premier coup de pelle.',
  },
];

const SITE = 'https://www.encaci.ci';
const homeFaq = [
  { q: 'Qui est ENCACI ?', a: 'ENCACI (Entreprise de Construction et d’Aménagement en Côte d’Ivoire) est une entreprise de BTP basée à Angré Star 14, Abidjan. Elle accompagne particuliers, entreprises et investisseurs de l’étude du projet jusqu’aux finitions.' },
  { q: 'Dans quelles villes ENCACI intervient-elle ?', a: 'ENCACI intervient à Abidjan (Cocody, Angré, Riviera, Yopougon, Abobo, Marcory, Bingerville…) et partout en Côte d’Ivoire : Yamoussoukro, Bouaké, San-Pédro, Grand-Bassam, Assinie et les autres villes du pays.' },
  { q: 'Quels travaux de construction réalise ENCACI ?', a: `ENCACI propose ${serviceCount} prestations en six domaines : études et préparation (plans, permis de construire, topographie), gros œuvre (terrassement, fondations, béton armé, maçonnerie), second œuvre (électricité, plomberie, climatisation), finitions (carrelage, peinture, menuiserie), extérieur et VRD, et services complémentaires.` },
  { q: 'Comment obtenir un devis de construction à Abidjan ?', a: 'Appelez ENCACI au 07 57 59 68 05, écrivez sur WhatsApp ou remplissez le formulaire de la page Contacts. Nous étudions votre terrain, vos plans et votre budget pour établir un devis détaillé.' },
  { q: 'ENCACI accompagne-t-elle les démarches administratives ?', a: 'Oui. ENCACI aide à constituer les dossiers de permis de construire, de titre foncier (ACD) et de raccordement aux réseaux d’eau et d’électricité en Côte d’Ivoire.' },
];

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Entreprise de construction à Abidjan : devis rapide' },
    { name: 'description', content: 'Maçonnerie, plomberie, électricité, carrelage, menuiserie : confiez votre chantier à des équipes qualifiées. Appelez-nous, demandez votre devis !' },
    { property: 'og:title', content: "Entreprise de construction et d'aménagement à Abidjan" },
    { property: 'og:description', content: 'Maçonnerie, plomberie, électricité, carrelage, menuiserie : confiez votre chantier à des équipes qualifiées. Appelez-nous, demandez votre devis !' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `${SITE}/` },
    { property: 'og:locale', content: 'fr_CI' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
  links: [{ rel: 'canonical', href: `${SITE}/` }],
  scripts: [
    { type: 'application/ld+json', children: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'GeneralContractor', '@id': `${SITE}/#entreprise`,
      name: 'ENCACI', legalName: 'Entreprise de Construction et d’Aménagement en Côte d’Ivoire',
      url: `${SITE}/`, logo: `${SITE}/favicon.png`, image: `${SITE}/favicon.png`,
      telephone: '+2250757596805', email: 'contact@encaci.ci',
      address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressRegion: 'Cocody', addressCountry: 'CI' },
      geo: { '@type': 'GeoCoordinates', latitude: 5.381176, longitude: -3.970167 },
      areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
      knowsAbout: services.map((s) => s.title),
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services de construction ENCACI', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: `${SITE}/services/${s.id}` } })) },
    }) },
    { type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'ENCACI', url: `${SITE}/`, inLanguage: 'fr-CI' }) },
  ] }),
  component: Home,
});

