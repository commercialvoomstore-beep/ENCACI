import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { specialties } from '@/lib/site-data';

const SITE_URL = 'https://build-buddy-pro-12.lovable.app';
const LIST_URL = `${SITE_URL}/notre-specialite`;

export const Route = createFileRoute('/notre-specialite/')({ head: () => ({ meta: [
  { title: 'Notre spécialité — Métiers du bâtiment ENCACI à Abidjan, Côte d’Ivoire' }, { name: 'description', content: 'Découvrez les corps de métier d’ENCACI à Abidjan et partout en Côte d’Ivoire : charpentier, électricien du bâtiment, plombier sanitaire, menuisier, étancheur, vitrier, plaquiste, carreleur, plâtrier, ferrailleur et maçon.' },
  { property: 'og:title', content: 'Notre spécialité — Métiers du bâtiment ENCACI' }, { property: 'og:description', content: 'Les corps de métier qui font la force d’ENCACI, à Abidjan et partout en Côte d’Ivoire.' },
  { property: 'og:url', content: LIST_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: LIST_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${LIST_URL}#collection`,
    name: 'Notre spécialité — Métiers du bâtiment ENCACI', url: LIST_URL,
    about: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: specialties.map((s, i) => ({
        '@type': 'ListItem', position: i + 1, name: `${s.role} à Abidjan`, url: `${LIST_URL}/${s.id}`,
      })),
    },
  }),
}, {
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Notre spécialité', item: LIST_URL },
    ],
  }),
}] }), component: Specialites });

function Specialites() {
  return <main>
    <PageIntro eyebrow="Métiers / ENCACI" title="Notre spécialité, ce sont nos corps de métier." description="À Abidjan et partout en Côte d’Ivoire, ENCACI s’appuie sur des équipes spécialisées par corps de métier. Chaque intervention est confiée à des professionnels formés à leur domaine, pour une exécution précise à toutes les étapes du chantier." />
    <section className="section-pad"><div className="site-container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {specialties.map(s => <Link key={s.id} to="/notre-specialite/$id" params={{ id: s.id }} className="group flex h-full flex-col border border-border bg-background">
        <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
        <div className="flex flex-1 flex-col p-6">
          <p className="eyebrow">Notre spécialité</p>
          <h2 className="mt-3 font-display text-2xl font-bold">{s.title}</h2>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-construction">{s.role}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{s.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Découvrir ce métier <ArrowUpRight className="size-4" /></span>
        </div>
      </Link>)}
    </div></section>
    <ContactBand />
  </main>;
}
