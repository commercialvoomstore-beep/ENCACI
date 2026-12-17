import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { rentalCatalog } from '@/lib/location-catalog';
import { rentalPages } from '@/lib/location-pages';
import { rentalItems } from '@/lib/location-items';
import heroImg from '@/assets/ecaci-hero-slide-2.jpg';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/location`;
const TITLE = 'Location de matériel de chantier à Abidjan | ENCACI';
const DESCRIPTION = 'Location de matériel de chantier à Abidjan et en Côte d’Ivoire : engins, échafaudages, grues, béton, coffrage, groupes électrogènes et outillage BTP. ENCACI.';
const IMG_ALT = 'Matériel et engins de chantier disponibles à la location pour les chantiers de construction à Abidjan';
const PRICE_NOTE = 'Pour toute demande de prix, contactez-nous.';
const total = rentalCatalog.reduce((n, c) => n + c.items.length, 0);

const faq: [string, string][] = [
  ['Quel matériel de chantier peut-on louer à Abidjan ?', 'Engins de terrassement, matériel de compactage et de VRD, camions, matériel de levage, échafaudages et nacelles, matériel de béton et de maçonnerie, coffrage, démolition, groupes électrogènes, pompes, instruments de mesure, outillage de plomberie et de finition, et équipements de base-vie et de sécurité.'],
  ['Comment connaître le prix d’une location ?', `${PRICE_NOTE} Indiquez le matériel souhaité, la durée d’utilisation et l’adresse du chantier.`],
  ['Louez-vous en dehors d’Abidjan ?', 'Oui, nous intervenons à Abidjan et dans le reste de la Côte d’Ivoire selon le chantier. Contactez-nous avec la localisation.'],
  ['Comment demander une location ?', 'Appelez le 07 57 59 68 05 ou utilisez la page contact, en précisant le matériel, la durée et le lieu du chantier.'],
];

export const Route = createFileRoute('/location/')({
  head: () => ({
    meta: [
      { title: TITLE }, { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE }, { property: 'og:description', content: DESCRIPTION },
      { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
      { property: 'og:image', content: `${SITE_URL}${heroImg}` }, { property: 'og:image:alt', content: IMG_ALT },
      { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: `${SITE_URL}${heroImg}` },
    ],
    links: [{ rel: 'canonical', href: PAGE_URL }],
    scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${PAGE_URL}#service`,
        name: 'Location de matériel de chantier à Abidjan', serviceType: 'Location de matériel BTP', url: PAGE_URL, description: DESCRIPTION,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
        areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Matériel de location', itemListElement: rentalCatalog.map(c => ({ '@type': 'OfferCatalog', name: c.title, itemListElement: c.items.map(([n]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) })) },
      }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Location de matériel', item: PAGE_URL },
        ],
      }),
    }],
  }),
  component: Location,
});

function Location() {
  return <main>
    <section className="relative flex min-h-[420px] items-end overflow-hidden bg-ink text-inverse md:min-h-[500px]">
      <img src={heroImg} alt={IMG_ALT} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.23em] text-highlight">Location / ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">Location de matériel de chantier à Abidjan et en Côte d’Ivoire</h1>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">Engins, échafaudages, levage, béton, coffrage, énergie, outillage et base-vie : {total} équipements classés en 14 familles. {PRICE_NOTE}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un prix <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
        </div>
      </div>
    </section>

    <section className="border-b border-border bg-secondary"><div className="site-container grid gap-6 py-8 sm:grid-cols-3">
      {[[String(total), 'équipements à la location'], ['14', 'familles de matériel'], ['Abidjan', 'et toute la Côte d’Ivoire']].map(([v, l]) => <div key={l} className="border-l-2 border-primary pl-5"><p className="font-display text-3xl font-bold">{v}</p><p className="mt-1 text-sm text-muted-foreground">{l}</p></div>)}
    </div></section>

    <section className="section-pad"><div className="site-container">
      <p className="max-w-3xl text-lg leading-8 text-muted-foreground">ENCACI propose la location de matériel et d’outillage de chantier à Abidjan et partout en Côte d’Ivoire, pour les particuliers, les entreprises et les professionnels du bâtiment et des travaux publics.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rentalCatalog.map(c => { const page = rentalPages[c.n - 1]!; const first = rentalItems.find(i => i.familyN === c.n)!; return <Link key={c.n} to="/location/$slug" params={{ slug: page.slug }} className="group flex h-full flex-col border border-border bg-background">
          <div className="aspect-[16/10] overflow-hidden"><img src={first.image} alt={`${page.short} : matériel de location à Abidjan`} width={1600} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
          <div className="flex flex-1 flex-col p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-construction">{String(c.n).padStart(2, '0')} · {c.items.length} équipements</p>
            <h3 className="mt-2 font-display text-xl font-bold">{page.short}</h3>
            <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{page.intro}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Voir la famille <ArrowUpRight className="size-4" /></span>
          </div>
        </Link>; })}
      </div>
    </div></section>

    <section className="bg-ink py-12 text-inverse"><div className="site-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div><h2 className="font-display text-2xl font-bold md:text-3xl">Une question sur nos tarifs ?</h2><p className="mt-2 text-lg text-inverse/90">{PRICE_NOTE}</p></div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un prix <ArrowUpRight /></Link></Button>
        <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
      </div>
    </div></section>

    <section className="section-pad pt-0 md:pt-0"><div className="site-container">
      <h2 className="section-title">Tout le matériel, famille par famille</h2>
      <nav aria-label="Familles de matériel" className="mt-6"><ul className="flex flex-wrap gap-2">{rentalCatalog.map(c => <li key={c.n}><a href={`#famille-${c.n}`} className="block border border-border bg-secondary px-3 py-1.5 text-xs font-semibold hover:border-primary">{c.n}. {rentalPages[c.n - 1]!.short}</a></li>)}</ul></nav>
      {rentalCatalog.map(c => <section key={c.n} id={`famille-${c.n}`} className="mt-14 scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-primary pb-3">
          <h3 className="font-display text-2xl font-bold md:text-3xl">{c.n}. {c.title}</h3>
          <Link to="/location/$slug" params={{ slug: rentalPages[c.n - 1]!.slug }} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-construction hover:underline">Voir la famille <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rentalItems.filter(i => i.familyN === c.n).map(i => <Link key={i.slug} to="/location/$slug/$item" params={{ slug: i.familySlug, item: i.slug }} className="group flex h-full flex-col border border-border bg-background transition-colors hover:border-primary">
            <div className="aspect-[16/10] overflow-hidden"><img src={i.image} alt={i.alt} width={1600} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
            <div className="flex flex-1 flex-col p-5">
              <h4 className="font-display text-base font-bold leading-snug">{i.name}</h4>
              {i.detail && <p className="mt-2 text-sm leading-5 text-muted-foreground">{i.summary}</p>}
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold uppercase tracking-wide text-construction">Découvrir <ArrowUpRight className="size-3.5" /></span>
            </div>
          </Link>)}
        </div>
      </section>)}
    </div></section>

    <section className="section-pad bg-secondary"><div className="site-container max-w-4xl">
      <h2 className="section-title">Location de matériel à Abidjan : vos questions fréquentes</h2>
      <div className="mt-8 divide-y divide-border border-y border-border bg-background px-6">
        {faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
      </div>
    </div></section>
    <ContactBand />
  </main>;
}
