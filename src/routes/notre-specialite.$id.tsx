import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { specialties } from '@/lib/site-data';

const SITE_URL = 'https://build-buddy-pro-12.lovable.app';

export const Route = createFileRoute('/notre-specialite/$id')({
  loader: ({ params }) => {
    const index = specialties.findIndex(s => s.id === params.id);
    if (index === -1) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? specialties[loaderData.index] : undefined;
    if (!s) return { meta: [{ title: 'Métier introuvable — ENCACI' }, { name: 'robots', content: 'noindex' }] };
    const title = `${s.metaTitle} | ENCACI`;
    const description = `${s.summary} ENCACI met à votre disposition des ${s.role.toLocaleLowerCase('fr')} qualifiés à Abidjan et partout en Côte d’Ivoire.`;
    const url = `${SITE_URL}/notre-specialite/${s.id}`;
    return { meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:url', content: url }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ], links: [{ rel: 'canonical', href: url }], scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
        name: s.role, serviceType: s.title, description: s.description,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/` },
        areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
        url,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: `Interventions ${s.role}`, itemListElement: s.scope.map((entry) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: entry } })) },
      }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Notre spécialité', item: `${SITE_URL}/notre-specialite` },
          { '@type': 'ListItem', position: 3, name: s.title, item: url },
        ],
      }),
    }] };
  },
  notFoundComponent: SpecialtyNotFound,
  component: SpecialtyPage,
});

function SpecialtyNotFound() {
  return <main className="section-pad"><div className="site-container"><h1 className="section-title">Métier introuvable</h1><Button asChild className="mt-6 rounded-none"><Link to="/notre-specialite">Voir tous nos métiers</Link></Button></div></main>;
}

function SpecialtyPage() {
  const { index } = Route.useLoaderData();
  const s = specialties[index];
  if (!s) return null;
  const prev = specialties[index - 1];
  const next = specialties[index + 1];
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={s.image} alt={s.title} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <Link to="/notre-specialite" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inverse/85 hover:text-inverse"><ArrowLeft className="size-4" /> Notre spécialité</Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.23em] text-highlight">Notre spécialité / Métier ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{s.title}</h1>
        <p className="mt-4 text-sm font-bold uppercase tracking-wide text-highlight">{s.role}</p>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">{s.summary} À Abidjan et partout en Côte d’Ivoire.</p>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div>
        <p className="eyebrow">Ce métier chez ENCACI</p>
        <h2 className="section-title mt-4">Un savoir-faire dédié à ce corps de métier</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{s.description}</p>
        <h3 className="mt-10 font-display text-2xl font-bold">Notre intervention comprend</h3>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-3">
          {s.scope.map((entry) => <div key={entry} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><p className="mt-5 text-sm font-semibold leading-6">{entry}</p></div>)}
        </div>
        <p className="mt-10 text-sm leading-7 text-muted-foreground">Ce métier intervient le plus souvent en lien avec nos autres corps de métier. Découvrez l’ensemble de <Link to="/services" className="font-semibold text-construction underline underline-offset-4">nos services de construction à Abidjan</Link> ou revenez à <Link to="/notre-specialite" className="font-semibold text-construction underline underline-offset-4">notre spécialité</Link>.</p>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin de ce métier ?</h2>
        <p className="mt-4 text-sm leading-7 text-inverse-muted">Échangeons sur votre projet pour définir précisément le périmètre de l’intervention de nos {s.role.toLocaleLowerCase('fr')}.</p>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250100959595" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />01 00 95 95 95</a>
      </aside>
    </div></section>

    <section className="border-t border-border"><div className="site-container grid gap-px py-8 sm:grid-cols-2">
      {prev ? <Link to="/notre-specialite/$id" params={{ id: prev.id }} className="group py-4"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground"><ArrowLeft className="size-4" />Métier précédent</span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{prev.title}</span></Link> : <span />}
      {next && <Link to="/notre-specialite/$id" params={{ id: next.id }} className="group py-4 sm:text-right"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground sm:justify-end">Métier suivant<ArrowRight className="size-4" /></span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{next.title}</span></Link>}
    </div></section>
    <ContactBand />
  </main>;
}
