import { createFileRoute, Link, notFound, redirect } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { serviceInsights, services } from '@/lib/site-data';
import { subServiceContent } from '@/lib/subservice-content';
import { grosOeuvreContent } from '@/lib/gros-oeuvre-content';
import { extraContent, relatedOfferings } from '@/lib/extra-content';
import { deepContent } from '@/lib/deep-content';

const SITE_URL = 'https://www.encaci.ci';
const getEnrichment = (serviceId: string, itemId: string) =>
  subServiceContent[itemId] ?? (serviceId === 'gros-oeuvre' ? grosOeuvreContent[itemId] : undefined) ?? extraContent[itemId];
const getFaq = (serviceId: string, itemId: string) => [
  ...(getEnrichment(serviceId, itemId)?.faq ?? []),
  ...(deepContent[itemId]?.extraFaq ?? []).map(([q, a]) => ({ q, a })),
];

export const Route = createFileRoute('/services/$id/$itemId')({
  loader: ({ params }) => {
    if (params.id === 'amenagement-et-decoration') {
      const destination = params.itemId === 'amenagement-exterieur' ? 'exterieur-et-vrd' : 'finitions';
      if (services.some(service => service.id === destination && service.items.some(item => item.id === params.itemId))) {
        throw redirect({ to: '/services/$id/$itemId', params: { id: destination, itemId: params.itemId }, replace: true });
      }
    }
    const serviceIndex = services.findIndex(service => service.id === params.id);
    const service = services[serviceIndex];
    const itemIndex = service?.items.findIndex(item => item.id === params.itemId) ?? -1;
    if (!service || itemIndex === -1) throw notFound();
    return { serviceIndex, itemIndex };
  },
  head: ({ loaderData }) => {
    const service = loaderData ? services[loaderData.serviceIndex] : undefined;
    const item = service && loaderData ? service.items[loaderData.itemIndex] : undefined;
    if (!service || !item) return { meta: [{ title: 'Prestation introuvable — ENCACI' }, { name: 'robots', content: 'noindex' }] };
    const enrichment = getEnrichment(service.id, item.id);
    const faq = getFaq(service.id, item.id);
    const title = enrichment?.seoTitle ?? `${item.title} à Abidjan — ENCACI`;
    const description = `${enrichment?.metaDescription ?? `${item.detail} Découvrez l’accompagnement professionnel d’ENCACI à Abidjan.`} Intervention à Abidjan et partout en Côte d’Ivoire.`;
    const url = `${SITE_URL}/services/${service.id}/${item.id}`;
    return { meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
    ], links: [{ rel: 'canonical', href: url }], scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Nos services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_URL}/services/${service.id}` },
          { '@type': 'ListItem', position: 4, name: item.title, item: url },
        ],
      }),
    }, ...(faq.length ? [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faq.map(entry => ({ '@type': 'Question', name: entry.q, acceptedAnswer: { '@type': 'Answer', text: entry.a } })),
      }),
    }] : []), ...(enrichment ? [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service',
        name: enrichment.schemaName, serviceType: enrichment.schemaType,
        provider: { '@type': 'Organization', name: 'ENCACI', url: SITE_URL },
        areaServed: { '@type': 'Country', name: 'Côte d’Ivoire' },
        description: enrichment.schemaDescription,
        url: `${SITE_URL}/services/${service.id}/${item.id}`,
      }),
    }] : [])] };
  },
  notFoundComponent: SubServiceNotFound,
  component: SubServicePage,
});

function SubServiceNotFound() {
  return <main className="section-pad"><div className="site-container"><h1 className="section-title">Prestation introuvable</h1><Button asChild className="mt-6 rounded-none"><Link to="/services">Découvrir nos services</Link></Button></div></main>;
}

function SubServicePage() {
  const { serviceIndex, itemIndex } = Route.useLoaderData();
  const service = services[serviceIndex];
  const item = service?.items[itemIndex];
  if (!service || !item) return null;
  const previous = service.items[itemIndex - 1];
  const next = service.items[itemIndex + 1];
  const enrichment = getEnrichment(service.id, item.id);
  const deep = deepContent[item.id];
  const faq = getFaq(service.id, item.id);
  const related = (relatedOfferings[item.id] ?? []).flatMap(rid => {
    for (const s of services) { const it = s.items.find(i => i.id === rid); if (it) return [{ serviceId: s.id, serviceTitle: s.title, item: it }]; }
    return [];
  });
  const heroTitle = enrichment?.h1 ?? item.title;
  const heroLead = enrichment?.tagline ?? item.detail;
  const lead = enrichment?.intro ?? serviceInsights[item.id] ?? `${item.detail} Les interventions sont définies en fonction du terrain, des caractéristiques de l’ouvrage et des besoins exprimés pour votre projet.`;

  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={item.image} alt={`Illustration de la prestation ${item.title}`} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <Link to="/services/$id" params={{ id: service.id }} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inverse/85 hover:text-inverse"><ArrowLeft className="size-4" /> {service.title}</Link>
        <p className="mt-7 text-xs font-bold uppercase tracking-[0.23em] text-highlight">{service.title} / ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{heroTitle}</h1>
         <p className="mt-5 max-w-2xl text-lg leading-8 text-inverse/90">{heroLead}</p>
         <p className="mt-3 text-sm font-semibold text-inverse/90">ENCACI intervient à Abidjan et partout en Côte d’Ivoire.</p>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <p className="eyebrow">Expertise ENCACI</p>
        <h2 className="section-title mt-4">{deep ? `${item.title} : notre expertise à Abidjan` : 'Une exécution précise et maîtrisée.'}</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{lead}</p>
        {enrichment ? (
          <>
            <h3 className="mt-10 font-display text-2xl font-bold">{enrichment.audienceTitle}</h3>
            <p className="mt-4 leading-8 text-muted-foreground">{enrichment.audience}</p>
          </>
        ) : (
          <p className="mt-5 leading-8 text-muted-foreground">Pour définir l’intervention, nous échangeons sur vos attentes, les caractéristiques du site et l’avancement de votre projet. Cette prestation s’inscrit dans le domaine « {service.title} » et peut être envisagée avec les autres travaux nécessaires à votre ouvrage.</p>
        )}
        <h3 className="mt-12 font-display text-2xl font-bold">Notre intervention comprend</h3>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-3">
          {enrichment
            ? enrichment.scope.map((entry) => <div key={entry.title} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><p className="mt-5 text-sm font-semibold leading-6">{entry.title}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{entry.detail}</p></div>)
            : item.scope.map((entry) => <div key={entry} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><p className="mt-5 text-sm font-semibold leading-6">{entry}</p></div>)}
        </div>
        {enrichment?.glossaryTitle && enrichment.glossary && (
          <div className="mt-12 border-l-4 border-primary bg-secondary p-6 md:p-8">
            <h3 className="font-display text-xl font-bold">{enrichment.glossaryTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
              {enrichment.glossary.map(entry => <li key={entry}>{entry}</li>)}
            </ul>
          </div>
        )}
        {deep && (
          <>
            <h3 className="mt-12 font-display text-2xl font-bold">{deep.methodTitle}</h3>
            <ol className="mt-6 space-y-5">
              {deep.steps.map(([title, detail], index) => <li key={title} className="flex gap-4"><span className="flex size-9 shrink-0 items-center justify-center bg-primary font-display text-sm font-bold text-primary-foreground">{index + 1}</span><div><p className="font-semibold leading-7">{title}</p><p className="mt-1 text-sm leading-7 text-muted-foreground">{detail}</p></div></li>)}
            </ol>
            <h3 className="mt-12 font-display text-2xl font-bold">{deep.localTitle}</h3>
            {deep.local.map(paragraph => <p key={paragraph.slice(0, 40)} className="mt-4 leading-8 text-muted-foreground">{paragraph}</p>)}
            <h3 className="mt-12 font-display text-2xl font-bold">{deep.pointsTitle}</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 text-sm leading-6 sm:grid-cols-2">
              {deep.points.map(point => <li key={point} className="flex gap-3"><Check className="size-5 shrink-0 text-construction" />{point}</li>)}
            </ul>
          </>
        )}
        {enrichment && (
          <>
            <h3 className="mt-12 font-display text-2xl font-bold">{enrichment.benefitsTitle}</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {enrichment.benefits.map(benefit => <li key={benefit} className="flex gap-3 border-t-2 border-primary bg-secondary p-4 text-sm font-semibold leading-6"><Check className="size-5 shrink-0 text-construction" />{benefit}</li>)}
            </ul>
          </>
        )}
        {related.length > 0 && (
          <div className="mt-10 border-t border-border pt-8">
             <h3 className="font-display text-xl font-bold">Prestations liées à Abidjan et partout en Côte d’Ivoire</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map(r => <Link key={r.item.id} to="/services/$id/$itemId" params={{ id: r.serviceId, itemId: r.item.id }} className="group flex items-start justify-between gap-3 border border-border p-4 hover:border-primary hover:bg-accent"><span><span className="block text-xs font-bold uppercase tracking-wide text-muted-foreground">{r.serviceTitle}</span><span className="mt-1 block text-sm font-semibold">{r.item.title}</span></span><ArrowUpRight className="size-4 shrink-0 text-construction" /></Link>)}
            </div>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">Découvrez toutes nos prestations du domaine <Link to="/services/$id" params={{ id: service.id }} className="font-semibold text-construction underline underline-offset-4">{service.title}</Link> ou l’ensemble de <Link to="/services" className="font-semibold text-construction underline underline-offset-4">nos services de construction à Abidjan</Link>.</p>
          </div>
        )}
        <div className="mt-12 overflow-hidden"><img src={item.image} alt={`Travaux de ${item.title.toLocaleLowerCase('fr')}`} width={1600} height={800} loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" /></div>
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

    {enrichment && (
      <>
        <section className="section-pad border-t border-border bg-secondary/40"><div className="site-container">
          <p className="eyebrow">Questions fréquentes</p>
          <h2 className="section-title mt-4">{deep ? `Vos questions : ${item.title.toLocaleLowerCase('fr')} à Abidjan` : 'Vos questions sur cette prestation.'}</h2>
          <Accordion type="single" collapsible className="mt-8 max-w-3xl">
            {faq.map((entry, index) => (
              <AccordionItem key={entry.q} value={`faq-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">{entry.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-7 text-muted-foreground">{entry.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div></section>
        <section className="border-t border-border"><div className="site-container grid gap-8 py-12 lg:grid-cols-[1.3fr_.7fr] lg:items-center">
          <p className="font-display text-xl font-bold leading-8 md:text-2xl md:leading-9">{enrichment.cta}</p>
          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:justify-end">
            <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
            <Button asChild variant="outline" className="h-12 rounded-none font-bold uppercase"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
          </div>
        </div></section>
      </>
    )}

    <section className="border-t border-border"><div className="site-container grid gap-px py-8 sm:grid-cols-2">
      {previous ? <Link to="/services/$id/$itemId" params={{ id: service.id, itemId: previous.id }} className="group py-4"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground"><ArrowLeft className="size-4" />Prestation précédente</span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{previous.title}</span></Link> : <span />}
      {next && <Link to="/services/$id/$itemId" params={{ id: service.id, itemId: next.id }} className="group py-4 sm:text-right"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground sm:justify-end">Prestation suivante<ArrowRight className="size-4" /></span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{next.title}</span></Link>}
    </div></section>
    <ContactBand />
  </main>;
}
