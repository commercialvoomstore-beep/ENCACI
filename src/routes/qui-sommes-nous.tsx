import { createFileRoute } from '@tanstack/react-router';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { images, services } from '@/lib/site-data';

const SITE_URL = 'https://build-buddy-pro-12.lovable.app';
const PAGE_URL = `${SITE_URL}/qui-sommes-nous`;

export const Route = createFileRoute('/qui-sommes-nous')({ head: () => ({ meta: [
  { title: 'Qui sommes-nous ? — ENCACI, Entreprise de Construction et d’Aménagement en Côte d’Ivoire' }, { name: 'description', content: 'ENCACI, entreprise de construction et d’aménagement basée à Angré Star 14, Abidjan, accompagne vos projets de construction, rénovation et aménagement partout en Côte d’Ivoire.' },
  { property: 'og:title', content: 'Qui sommes-nous ? — ENCACI, Entreprise de Construction et d’Aménagement en Côte d’Ivoire' }, { property: 'og:description', content: 'De la conception aux finitions, ENCACI intervient à Abidjan et partout en Côte d’Ivoire.' }, { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: PAGE_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${PAGE_URL}#about`,
    name: 'Qui sommes-nous ? — ENCACI', url: PAGE_URL,
    mainEntity: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
  }),
}, {
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Qui sommes-nous', item: PAGE_URL },
    ],
  }),
}] }), component: About });
function About() { return <main><PageIntro eyebrow="L’entreprise / ENCACI" title="Entreprise de Construction et d’Aménagement en Côte d’Ivoire." description="Depuis Abidjan, ENCACI accompagne vos projets de construction et d’aménagement partout en Côte d’Ivoire." /><section className="section-pad"><div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20"><img src={images.about} alt="Exemple d’aménagement intérieur contemporain" width={1100} height={836} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" /><div><p className="eyebrow">Qui sommes-nous ?</p><h2 className="section-title mt-4">Un projet pensé dans son ensemble.</h2><p className="mt-6 leading-8 text-muted-foreground"><strong className="font-semibold text-foreground">ENCACI</strong> — Entreprise de Construction et d’Aménagement en Côte d’Ivoire — est implantée à Angré Star 14, à Abidjan et intervient partout en Côte d’Ivoire. Notre champ d’intervention va des études préalables à la réalisation du bâtiment, puis à l’organisation et à la finition de ses espaces intérieurs et extérieurs.</p><p className="mt-5 leading-8 text-muted-foreground">Chaque phase répond à une question concrète : comment concevoir un ouvrage adapté au terrain, construire une structure cohérente, intégrer les installations nécessaires et aménager des lieux fonctionnels ? Nous abordons ces étapes comme les parties d’un même projet.</p></div></div></section><section className="section-pad bg-secondary"><div className="site-container"><p className="eyebrow">Notre approche</p><h2 className="section-title mt-4">Six domaines complémentaires.</h2><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map(service => <div className="border-t-2 border-primary pt-6" key={service.id}><span className="font-display text-4xl font-bold text-construction">{service.number}</span><h3 className="mt-5 text-lg font-bold">{service.title}</h3></div>)}</div></div></section><section className="section-pad"><div className="site-container grid gap-10 md:grid-cols-2"><div><p className="eyebrow">Du terrain aux espaces de vie</p><h2 className="section-title mt-4">Des choix techniques au service du projet.</h2></div><div className="space-y-5 leading-8 text-muted-foreground"><p>La configuration du site, les caractéristiques de l’ouvrage et les besoins des occupants orientent les choix à chaque étape. Plans, structure, réseaux et matériaux sont envisagés ensemble pour faciliter la réalisation et l’usage futur du bâtiment.</p><p>Vous pouvez nous consulter pour une prestation précise ou pour discuter de plusieurs phases de votre projet. Nous définissons avec vous le périmètre de l’intervention avant d’établir une proposition adaptée.</p></div></div></section><ContactBand /></main> }
