import { actionTitle, DEVIS, PRIX } from '@/lib/seo';
import { createFileRoute, Link, notFound, redirect } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { services } from '@/lib/site-data';
import { domainDeepContent } from '@/lib/deep-content';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const SITE_URL = 'https://www.encaci.ci';

const domainMeta: Record<string, string> = {
  'etudes-et-preparation': 'Plans, étude de structure, relevés de terrain, estimation et permis : sécurisez votre projet avant le premier coup de pioche. Demandez votre devis !',
  'gros-oeuvre': 'Terrassement, fondations, maçonnerie, planchers et couverture : une structure solide pour votre bâtiment. Appelez-nous, demandez votre devis !',
  'second-oeuvre': 'Plomberie, électricité, climatisation et cloisons : des installations fiables pour des espaces prêts à vivre. Appelez-nous, demandez votre devis !',
  finitions: 'Enduits, carrelage, peinture, menuiseries intérieures : donnez à votre bâtiment un rendu soigné. Appelez-nous, demandez votre devis !',
  'exterieur-et-vrd': 'Voiries, réseaux, clôtures, espaces verts et abords : aménagez l’extérieur de votre propriété. Appelez-nous, demandez votre devis !',
  'services-complementaires': 'Entretien, rénovation, expertise et assistance : un accompagnement utile avant, pendant et après vos travaux. Appelez-nous, demandez votre devis !',
};

export const Route = createFileRoute('/services/$id/')({
  loader: ({ params }) => {
    if (params.id === 'amenagement-et-decoration') throw redirect({ to: '/services/$id', params: { id: 'finitions' }, replace: true });
    const index = services.findIndex(s => s.id === params.id);
    if (index === -1) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? services[loaderData.index] : undefined;
    if (!s) return { meta: [{ title: 'Service introuvable — ENCACI' }, { name: 'robots', content: 'noindex' }] };
    const title = actionTitle(`${s.title} à Abidjan`);
    const description = domainMeta[s.id] ?? `${s.intro} Demandez votre devis !`;
    const url = `${SITE_URL}/services/${s.id}`;
    return { meta: [
       { title }, { name: 'description', content: description },
       { property: 'og:title', content: title }, { property: 'og:description', content: `${s.description} À Abidjan et partout en Côte d’Ivoire.` },
      { property: 'og:url', content: url }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
    ], links: [{ rel: 'canonical', href: url }], scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
        name: s.title, description, url,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/` },
        areaServed: { '@type': 'Country', name: 'Côte d’Ivoire' },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: s.title, itemListElement: s.items.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item.title, url: `${url}/${item.id}` } })) },
      }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Nos services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: s.title, item: url },
        ],
      }),
    }, ...(domainDeepContent[s.id] ? [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: domainDeepContent[s.id]!.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }),
    }] : [])] };
  },
  notFoundComponent: ServiceNotFound,
  component: ServicePage,
});

function ServiceNotFound() {
  return <main className="section-pad"><div className="site-container"><h1 className="section-title">Service introuvable</h1><Button asChild className="mt-6 rounded-none"><Link to="/services">Voir tous nos services</Link></Button></div></main>;
}

function ServicePage() {
  const { index } = Route.useLoaderData();
  const s = services[index];
  if (!s) return null;
  const prev = services[index - 1];
  const next = services[index + 1];
  const deep = domainDeepContent[s.id];
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={s.image} alt={s.title} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <Link to="/services" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inverse/85 hover:text-inverse"><ArrowLeft className="size-4" /> Tous nos services</Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.23em] text-highlight">Domaine ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{s.title}</h1>
         <p className="mt-5 max-w-2xl text-lg text-inverse/90">{s.intro} À Abidjan et partout en Côte d’Ivoire.</p>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <p className="eyebrow">Notre prestation</p>
        <h2 className="section-title mt-4">Ce que nous réalisons pour vous</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{s.description}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {s.items.map((item) => <Link key={item.id} to="/services/$id/$itemId" params={{ id: s.id, itemId: item.id }} className="group block border-t-2 border-primary bg-secondary p-6 transition-colors hover:bg-accent">
            <div className="flex items-start justify-between gap-4"><h3 className="font-display text-lg font-bold">{item.title}</h3><ArrowUpRight className="size-5 shrink-0 text-construction transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
            <span className="mt-5 inline-block text-xs font-bold uppercase tracking-wide text-construction">Découvrir cette prestation</span>
          </Link>)}
        </div>
        {deep && (
          <>
            <h2 className="mt-14 font-display text-3xl font-bold">{deep.title}</h2>
            {deep.paragraphs.map(paragraph => <p key={paragraph.slice(0, 40)} className="mt-5 leading-8 text-muted-foreground">{paragraph}</p>)}
            <h3 className="mt-10 font-display text-2xl font-bold">{deep.stepsTitle}</h3>
            <ol className="mt-6 space-y-5">
              {deep.steps.map(([title, detail], i) => <li key={title} className="flex gap-4"><span className="flex size-9 shrink-0 items-center justify-center bg-primary font-display text-sm font-bold text-primary-foreground">{i + 1}</span><div><p className="font-semibold leading-7">{title}</p><p className="mt-1 text-sm leading-7 text-muted-foreground">{detail}</p></div></li>)}
            </ol>
          </>
        )}
        {s.id === 'etudes-et-preparation' && <p className="mt-8 text-sm leading-7 text-muted-foreground">Vous préparez votre terrain ? Découvrez notre accompagnement pour le <Link to="/services/$id/$itemId" params={{ id: s.id, itemId: 'demarches-administratives' }} className="font-semibold text-construction underline underline-offset-4">titre foncier et l’ACD à Abidjan</Link>.</p>}
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Pourquoi choisir ENCACI ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Étude du besoin et des contraintes du site', 'Articulation des différents travaux', 'Choix techniques adaptés au projet', 'Échange sur le périmètre de l’intervention'].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>

    {deep && (
      <section className="section-pad border-t border-border bg-secondary/40"><div className="site-container">
        <p className="eyebrow">Questions fréquentes</p>
        <h2 className="section-title mt-4">Vos questions sur {s.title.toLocaleLowerCase('fr')}.</h2>
        <Accordion type="single" collapsible className="mt-8 max-w-3xl">
          {deep.faq.map(([q, a], i) => (
            <AccordionItem key={q} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-7 text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div></section>
    )}

    <section className="border-t border-border"><div className="site-container grid gap-px py-8 sm:grid-cols-2">
       {prev ? <Link to="/services/$id" params={{ id: prev.id }} className="group py-4"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground"><ArrowLeft className="size-4" />Domaine précédent</span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{prev.title}</span></Link> : <span />}
       {next && <Link to="/services/$id" params={{ id: next.id }} className="group py-4 sm:text-right"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground sm:justify-end">Domaine suivant<ArrowRight className="size-4" /></span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{next.title}</span></Link>}
    </div></section>
    <ContactBand />
  </main>;
}
