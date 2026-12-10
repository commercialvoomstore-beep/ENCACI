import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Download } from 'lucide-react';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { specialties } from '@/lib/site-data';
import betonImg from '@/assets/beton-pret-a-l-emploi.jpg';

const SITE_URL = 'https://www.encaci.ci';
const LIST_URL = `${SITE_URL}/notre-specialite`;

export const Route = createFileRoute('/notre-specialite/')({ head: () => ({ meta: [
  { title: 'Spécialités du bâtiment à Abidjan | ENCACI' }, { name: 'description', content: '45 métiers du bâtiment à Abidjan : maçon, électricien, plombier, frigoriste, terrassier, paysagiste, pisciniste, chef de chantier. Devis ENCACI partout en Côte d’Ivoire.' },
  { property: 'og:title', content: 'Spécialités du bâtiment à Abidjan | ENCACI' }, { property: 'og:description', content: '45 métiers du bâtiment à Abidjan : maçon, électricien, plombier, frigoriste, terrassier, paysagiste, pisciniste, chef de chantier. Devis ENCACI partout en Côte d’Ivoire.' },
  { property: 'og:url', content: LIST_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: LIST_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${LIST_URL}#collection`,
    name: 'Notre spécialité — Métiers du bâtiment ENCACI', url: LIST_URL,
    about: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        ...specialties.map((s, i) => ({
          '@type': 'ListItem', position: i + 1, name: `${s.role} à Abidjan`, url: `${LIST_URL}/${s.id}`,
        })),
        { '@type': 'ListItem', position: specialties.length + 1, name: 'Béton prêt à l’emploi à Abidjan', url: `${SITE_URL}/beton-pret-a-l-emploi-abidjan` },
      ],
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
        <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} width={1600} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
        <div className="flex flex-1 flex-col p-6">
          <h2 className="font-display text-2xl font-bold">{s.title}</h2>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-construction">{s.role}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{s.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Découvrir ce métier <ArrowUpRight className="size-4" /></span>
        </div>
      </Link>)}
      <Link to="/beton-pret-a-l-emploi-abidjan" className="group flex h-full flex-col border border-border bg-background">
        <div className="aspect-[4/3] overflow-hidden"><img src={betonImg} alt="Béton prêt à l’emploi coulé par la goulotte d’un camion malaxeur à Abidjan" width={1600} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
        <div className="flex flex-1 flex-col p-6">
          <h2 className="font-display text-2xl font-bold">Béton prêt à l’emploi</h2>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-construction">Béton prêt à l’emploi à Abidjan</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Les classes de béton C12/15 à C40/50, leurs résistances en N/mm² et leurs usages : fondations, dalles, poteaux et planchers.</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Découvrir les classes de béton <ArrowUpRight className="size-4" /></span>
        </div>
      </Link>
    </div></section>
    <section className="pb-16"><div className="site-container">
      <div className="flex flex-col items-start justify-between gap-5 border border-border bg-secondary p-8 md:flex-row md:items-center">
        <div><h2 className="font-display text-2xl font-bold">Téléchargez la liste de nos métiers</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">La fiche PDF des corps de métier ENCACI, à conserver ou à transmettre.</p></div>
        <a href="/metiers-encaci.pdf" download="metiers-encaci.pdf" className="inline-flex h-12 items-center gap-2 bg-primary px-6 text-sm font-bold uppercase text-primary-foreground hover:bg-primary/90"><Download className="size-4" />Télécharger le PDF</a>
      </div>
    </div></section>
    <ContactBand />
  </main>;
}
