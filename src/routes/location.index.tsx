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

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="section-title">Le matériel disponible à la location</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">ENCACI propose la location de matériel et d’outillage de chantier à Abidjan et partout en Côte d’Ivoire, pour les particuliers, les entreprises et les professionnels du bâtiment et des travaux publics.</p>
        <p className="mt-4 rounded-none border-l-2 border-primary bg-secondary p-5 text-lg font-bold">{PRICE_NOTE}</p>
        <nav aria-label="Familles de matériel" className="mt-8"><ul className="flex flex-wrap gap-3">{rentalCatalog.map(c => <li key={c.n}><Link to="/location/$slug" params={{ slug: rentalPages[c.n - 1]!.slug }} className="block border border-border bg-secondary px-4 py-2 text-sm font-semibold hover:border-primary">{c.n}. {c.title}</Link></li>)}</ul></nav>

        {rentalCatalog.map(c => <section key={c.n} id={`famille-${c.n}`} className="mt-12 scroll-mt-28">
          <h2 className="font-display text-3xl font-bold"><Link to="/location/$slug" params={{ slug: rentalPages[c.n - 1]!.slug }} className="hover:text-construction">{c.n}. {c.title}</Link></h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {rentalItems.filter(i => i.familyN === c.n).map(i => <Link key={i.slug} to="/location/$slug/$item" params={{ slug: i.familySlug, item: i.slug }} className="group flex h-full flex-col border border-border bg-background">
              <div className="aspect-[4/3] overflow-hidden"><img src={i.image} alt={i.alt} width={1600} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold">{i.name}</h3>
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-construction">{i.familyShort}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{i.summary}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Découvrir cette location <ArrowUpRight className="size-4" /></span>
              </div>
            </Link>)}
          </div>
          <p className="mt-5 text-sm"><Link to="/location/$slug" params={{ slug: rentalPages[c.n - 1]!.slug }} className="inline-flex items-center gap-2 font-bold text-construction hover:underline">Voir la page {c.title.toLowerCase()} <ArrowUpRight className="size-4" /></Link></p>
        </section>)}

        <p className="mt-12 border-l-2 border-primary bg-secondary p-5 text-lg font-bold">{PRICE_NOTE}</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Location de matériel à Abidjan : vos questions fréquentes</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
        </div>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin de matériel ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Conseil sur le matériel adapté', 'Livraison sur chantier sur demande', 'Intervention à Abidjan et en Côte d’Ivoire', PRICE_NOTE].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un prix <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>
    <ContactBand />
  </main>;
}
