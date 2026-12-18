import { actionTitle, DEVIS, PRIX } from '@/lib/seo';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { ZonesBlock } from '@/components/zones-block';
import { rentalCatalog } from '@/lib/location-catalog';
import { rentalPages } from '@/lib/location-pages';
import heroImg from '@/assets/ecaci-hero-slide-2.jpg';

const SITE_URL = 'https://www.encaci.ci';
const PRICE_NOTE = 'Pour toute demande de prix, contactez-nous.';
const find = (slug: string) => rentalPages.find(p => p.slug === slug);

export const Route = createFileRoute('/location/$slug')({
  loader: ({ params }) => { const page = find(params.slug); if (!page) throw notFound(); return page; },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const p = loaderData; const url = `${SITE_URL}/location/${p.slug}`;
    const items = rentalCatalog.find(c => c.n === p.n)!.items;
    return {
      meta: [
        { title: actionTitle(p.t, PRIX) }, { name: 'description', content: p.m },
        { property: 'og:title', content: p.t }, { property: 'og:description', content: p.m },
        { property: 'og:url', content: url }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
        { property: 'og:image', content: `${SITE_URL}${heroImg}` }, { name: 'twitter:card', content: 'summary_large_image' },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [{
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: p.h1, serviceType: p.short, url, description: p.m,
          provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
          areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
          hasOfferCatalog: { '@type': 'OfferCatalog', name: p.short, itemListElement: items.map(([n]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) },
        }),
      }, {
        type: 'application/ld+json',
        children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
      }, {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Location de matériel', item: `${SITE_URL}/location` },
            { '@type': 'ListItem', position: 3, name: p.short, item: url },
          ],
        }),
      }],
    };
  },
  component: RentalFamily,
});

function RentalFamily() {
  const p = Route.useLoaderData();
  const items = rentalCatalog.find(c => c.n === p.n)!.items;
  const others = rentalPages.filter(o => o.slug !== p.slug);
  return <main>
    <section className="relative flex min-h-[380px] items-end overflow-hidden bg-ink text-inverse md:min-h-[460px]">
      <img src={heroImg} alt={`Matériel de location : ${p.short.toLowerCase()} pour chantiers à Abidjan`} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.23em] text-highlight"><Link to="/location" className="hover:underline">Location</Link> / ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-5xl">{p.h1}</h1>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">{p.intro}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un prix <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
        </div>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="section-title">Matériel disponible à la location</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {items.map(([name, detail]) => <li key={name} className="flex gap-3 py-3 leading-7"><Check className="mt-1.5 size-4 shrink-0 text-construction" aria-hidden="true" /><span><span className="font-semibold">{name}</span>{detail && <span className="text-muted-foreground"> ({detail})</span>}</span></li>)}
        </ul>
        <p className="mt-6 border-l-2 border-primary bg-secondary p-5 text-lg font-bold">{PRICE_NOTE}</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Pour quels travaux ?</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">{p.uses.map(u => <li key={u} className="border border-border p-4 text-sm font-semibold">{u}</li>)}</ul>

        <h2 className="mt-12 font-display text-3xl font-bold">Nos conseils pour bien choisir</h2>
        <div className="mt-6 space-y-6">
          {p.tips.map(([t, d]) => <div key={t} className="border-l-2 border-primary pl-5"><h3 className="font-display text-xl font-bold">{t}</h3><p className="mt-2 leading-7 text-muted-foreground">{d}</p></div>)}
        </div>

        <ZonesBlock subject={p.h1.replace(/ à Abidjan.*$/, '')} />

        <h2 className="mt-12 font-display text-3xl font-bold">Questions fréquentes</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {p.faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Prestations liées</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {p.rel.map(([d, i, label]) => <li key={label}>{d === 'notre-specialite'
            ? <Link to="/notre-specialite/$id" params={{ id: i }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link>
            : <Link to="/services/$id/$itemId" params={{ id: d, itemId: i }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link>}</li>)}
          {p.n === 5 && <li><Link to="/location-echafaudage-abidjan" className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">Location d’échafaudage<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>}
          {p.n === 6 && <li><Link to="/beton-pret-a-l-emploi-abidjan" className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">Béton prêt à l’emploi<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>}
        </ul>

        <h2 className="mt-12 font-display text-3xl font-bold">Autres familles de matériel</h2>
        <ul className="mt-5 flex flex-wrap gap-3">{others.map(o => <li key={o.slug}><Link to="/location/$slug" params={{ slug: o.slug }} className="block border border-border bg-secondary px-4 py-2 text-sm font-semibold hover:border-primary">{o.short}</Link></li>)}</ul>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin de ce matériel ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Conseil sur le matériel adapté', 'Intervention à Abidjan et en Côte d’Ivoire', PRICE_NOTE].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un prix <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>
    <ContactBand />
  </main>;
}
