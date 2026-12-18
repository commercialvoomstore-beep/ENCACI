import { actionTitle, DEVIS, PRIX } from '@/lib/seo';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { ZonesBlock } from '@/components/zones-block';
import { rentalPages } from '@/lib/location-pages';
import { findRentalItem, rentalItems } from '@/lib/location-items';

const SITE_URL = 'https://www.encaci.ci';
const PRICE_NOTE = 'Pour toute demande de prix, contactez-nous.';

export const Route = createFileRoute('/location/$slug_/$item')({
  loader: ({ params }) => { const item = findRentalItem(params.slug, params.item); if (!item) throw notFound(); return item; },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const i = loaderData; const url = `${SITE_URL}/location/${i.familySlug}/${i.slug}`;
    const faq = faqFor(i);
    return {
      meta: [
        { title: actionTitle(i.title, PRIX) }, { name: 'description', content: i.metaDescription },
        { property: 'og:title', content: i.title }, { property: 'og:description', content: i.metaDescription },
        { property: 'og:url', content: url }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
        { property: 'og:image', content: `${SITE_URL}${i.image}` }, { property: 'og:image:alt', content: i.alt },
        { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: `${SITE_URL}${i.image}` },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [{
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: i.name, serviceType: i.familyShort, url, description: i.metaDescription,
          provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
          areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
          image: { '@type': 'ImageObject', url: `${SITE_URL}${i.image}`, caption: i.alt },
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
            { '@type': 'ListItem', position: 2, name: 'Location de matériel', item: `${SITE_URL}/location` },
            { '@type': 'ListItem', position: 3, name: i.familyShort, item: `${SITE_URL}/location/${i.familySlug}` },
            { '@type': 'ListItem', position: 4, name: i.name, item: url },
          ],
        }),
      }],
    };
  },
  component: RentalItemPage,
});

function faqFor(i: { name: string; subject: string; detail: string }): [string, string][] {
  return [
    [`Comment demander la ${i.name.charAt(0).toLowerCase()}${i.name.slice(1)} à Abidjan ?`, `Appelez le 07 57 59 68 05 ou utilisez la page contact, en indiquant le matériel (${i.subject}), la durée d’utilisation et l’adresse du chantier.`],
    [`Quel est le prix de ${i.name.charAt(0).toLowerCase()}${i.name.slice(1)} ?`, PRICE_NOTE],
    ['Louez-vous en dehors d’Abidjan ?', 'Oui, nous intervenons à Abidjan et dans le reste de la Côte d’Ivoire selon le chantier. Contactez-nous avec la localisation.'],
  ];
}

function RentalItemPage() {
  const i = Route.useLoaderData();
  const family = rentalPages.find(p => p.slug === i.familySlug)!;
  const siblings = rentalItems.filter(o => o.familySlug === i.familySlug && o.slug !== i.slug);
  const faq = faqFor(i);
  return <main>
    <section className="relative flex min-h-[380px] items-end overflow-hidden bg-ink text-inverse md:min-h-[460px]">
      <img src={i.image} alt={i.alt} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.23em] text-highlight"><Link to="/location" className="hover:underline">Location</Link> / <Link to="/location/$slug" params={{ slug: i.familySlug }} className="hover:underline">{i.familyShort}</Link></p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-5xl">{i.name} à Abidjan et en Côte d’Ivoire</h1>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">{i.detail ? `${i.name} (${i.detail}) pour vos chantiers à Abidjan. ` : `${i.name} pour vos chantiers à Abidjan. `}{PRICE_NOTE}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un prix <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
        </div>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="section-title">{i.name} : en bref</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{i.name}{i.detail ? ` (${i.detail})` : ''} fait partie de notre catalogue « {i.familyShort} ». {family.intro}</p>
        <p className="mt-4 border-l-2 border-primary bg-secondary p-5 text-lg font-bold">{PRICE_NOTE}</p>

        <h2 className="mt-12 font-display text-3xl font-bold">À quoi sert {i.subject} ?</h2>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">{i.use}</p>
        <h3 className="mt-8 font-display text-xl font-bold">À vérifier avant de louer</h3>
        <p className="mt-3 leading-8 text-muted-foreground">{i.check}</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Pour quels travaux louer {i.subject} ?</h2>
        <p className="mt-4 leading-8 text-muted-foreground">Ce matériel s’utilise dans le cadre de la famille « {i.familyShort} », notamment pour :</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">{family.uses.map(u => <li key={u} className="flex gap-3 border border-border p-4 text-sm font-semibold"><Check className="mt-0.5 size-4 shrink-0 text-construction" aria-hidden="true" />{u}</li>)}</ul>

        <h2 className="mt-12 font-display text-3xl font-bold">Bien choisir sa location</h2>
        <div className="mt-6 space-y-6">
          {family.tips.map(([t, d]) => <div key={t} className="border-l-2 border-primary pl-5"><h3 className="font-display text-xl font-bold">{t}</h3><p className="mt-2 leading-7 text-muted-foreground">{d}</p></div>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Comment louer {i.subject} ?</h2>
        <ol className="mt-6 space-y-6">
          {[['Contactez-nous', `Indiquez le matériel souhaité (${i.subject}), la durée et l’adresse du chantier.`], ['Conseil et devis', 'Nous vérifions que le matériel correspond à vos travaux et vous répondons avec une proposition.'], ['Mise à disposition', 'Le matériel est mis à disposition selon les modalités convenues avec vous.']].map(([t, d], n) => <li key={t} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{n + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{t}</h3><p className="mt-2 leading-7 text-muted-foreground">{d}</p></li>)}
        </ol>

        <ZonesBlock subject={i.name} />

        <h2 className="mt-12 font-display text-3xl font-bold">{i.name} : vos questions fréquentes</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Autres locations : {i.familyShort.toLowerCase()}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {siblings.map(o => <li key={o.slug}><Link to="/location/$slug/$item" params={{ slug: o.familySlug, item: o.slug }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{o.name}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>)}
        </ul>
        <p className="mt-6 text-sm"><Link to="/location/$slug" params={{ slug: i.familySlug }} className="inline-flex items-center gap-2 font-bold text-construction hover:underline">Voir toute la famille « {i.familyShort} » <ArrowUpRight className="size-4" /></Link></p>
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
