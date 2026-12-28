import { createFileRoute } from '@/compat/router';
import { Contact } from './contacts-client';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/contacts`;

export const Route = createFileRoute('/contacts')({ head: () => ({ meta: [
  { title: 'Contactez ENCACI à Abidjan : devis rapide' }, { name: 'description', content: 'Un projet de construction, de rénovation ou d’aménagement ? Écrivez-nous ou appelez-nous : réponse rapide et devis sur mesure !' },
  { property: 'og:title', content: 'Contacts — ENCACI' }, { property: 'og:description', content: 'Parlons de votre projet à Abidjan ou partout en Côte d’Ivoire. Retrouvez ENCACI à Angré Star 14.' }, { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: PAGE_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ContactPage', '@id': `${PAGE_URL}#contact`,
    name: 'Contacts — ENCACI', url: PAGE_URL,
    mainEntity: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
  }),
}, {
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Contacts', item: PAGE_URL },
    ],
  }),
}] }), component: Contact });
