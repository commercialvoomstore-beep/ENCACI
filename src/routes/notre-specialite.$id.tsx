import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { specialties } from '@/lib/site-data';
import { charpenterieContent, electriciteBatimentContent } from '@/lib/specialty-content';

const SITE_URL = 'https://www.encaci.ci';

const specialtyMeta: Record<string, { title: string; description: string }> = {
  charpenterie: { title: 'Charpentier à Abidjan | Charpente métallique et bois', description: 'Une charpente métallique ou bois à Abidjan ? Étude, montage et contrôle avant couverture partout en Côte d’Ivoire. Demandez un devis à ENCACI.' },
  'electricite-du-batiment': { title: 'Électricien bâtiment à Abidjan | Installation électrique', description: 'Installation électrique de bâtiment à Abidjan : circuits, tableaux, câblage et essais avant mise en service. Demandez un devis à ENCACI.' },
  'plomberie-sanitaire': { title: 'Plombier à Abidjan | Plomberie sanitaire', description: 'Plomberie sanitaire à Abidjan : eau froide et chaude, évacuations, raccordements et essais d’étanchéité avant mise en service. Devis à ENCACI.' },
  ferraillage: { title: 'Ferrailleur à Abidjan | Ferraillage béton armé', description: 'Armatures de fondations, poteaux, poutres et dalles à Abidjan : façonnage selon plans et contrôle avant coulage. Demandez un devis à ENCACI.' },
  maconnerie: { title: 'Maçon à Abidjan | Travaux de maçonnerie', description: 'Murs, poteaux, fondations et soubassement à Abidjan : élévation conforme aux plans, niveaux et aplombs contrôlés. Demandez un devis à ENCACI.' },
  'platrerie-faux-plafonds': { title: 'Faux plafond et plâtrerie à Abidjan', description: 'Faux plafond et enduits au plâtre à Abidjan : supports préparés, surfaces dressées pour une peinture impeccable. Demandez un devis à ENCACI.' },
  carrelage: { title: 'Carreleur à Abidjan | Pose de carrelage', description: 'Carrelage de sols et murs à Abidjan : calepinage, pose précise, joints soignés. Faïence, grès et carrelage. Demandez un devis à ENCACI.' },
  plaquisterie: { title: 'Plaquiste, placo à Abidjan | Cloisons et plafonds', description: 'Cloisons et plafonds en plaques de plâtre à Abidjan : ossature, joints, isolation adaptée à chaque pièce. Demandez un devis à ENCACI.' },
  menuiserie: { title: 'Menuiserie aluminium, bois et PVC à Abidjan', description: 'Portes, fenêtres et placards sur mesure à Abidjan : aluminium, bois ou PVC, mesures prises sur site, pose et réglage. Demandez un devis à ENCACI.' },
  etancheite: { title: 'Étanchéité à Abidjan | Toiture et terrasse', description: 'Protégez votre toiture ou terrasse des infiltrations à Abidjan : étude et pose d’étanchéité. Demandez un devis à ENCACI.' },
  'vitrerie-miroiterie': { title: 'Vitrier à Abidjan | Vitres, miroirs, baies vitrées', description: 'Vitres, miroirs et baies vitrées sur mesure à Abidjan et en Côte d’Ivoire : prise de mesures et pose. Demandez un devis à ENCACI.' },
};

export const Route = createFileRoute('/notre-specialite/$id')({
  loader: ({ params }) => {
    const index = specialties.findIndex(s => s.id === params.id);
    if (index === -1) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? specialties[loaderData.index] : undefined;
    if (!s) return { meta: [{ title: 'Métier introuvable — ENCACI' }, { name: 'robots', content: 'noindex' }] };
    const content = s.id === 'charpenterie' ? charpenterieContent : s.id === 'electricite-du-batiment' ? electriciteBatimentContent : undefined;
    const meta = specialtyMeta[s.id];
    const title = meta?.title ?? (content ? `${content.h1}, Côte d’Ivoire | ENCACI` : `${s.metaTitle} | ENCACI`);
    const description = meta?.description ?? content?.metaDescription ?? `${s.summary} ENCACI met à votre disposition des ${s.role.toLocaleLowerCase('fr')} qualifiés à Abidjan et partout en Côte d’Ivoire.`;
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
        name: s.role, serviceType: s.title, description: content?.description ?? s.description,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250100959595' },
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
    }, ...(content ? [{
      type: 'application/ld+json',
      children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: content.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
    }] : [])] };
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
  const charpenterie = s.id === 'charpenterie' ? charpenterieContent : undefined;
  const electricite = s.id === 'electricite-du-batiment' ? electriciteBatimentContent : undefined;
  const content = charpenterie ?? electricite;
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={s.image} alt={s.title} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <Link to="/notre-specialite" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inverse/85 hover:text-inverse"><ArrowLeft className="size-4" /> Notre spécialité</Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.23em] text-highlight">Notre spécialité / Métier ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{content?.h1 ?? s.title}</h1>
        <p className="mt-4 text-sm font-bold uppercase tracking-wide text-highlight">{s.role}</p>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">{s.summary} À Abidjan et partout en Côte d’Ivoire.</p>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div>
        <p className="eyebrow">Ce métier chez ENCACI</p>
        {charpenterie ? <>
           <p className="mt-6 text-lg leading-8 text-muted-foreground">{charpenterie.description}</p>
          <h2 className="mt-10 font-display text-2xl font-bold">Qu’est-ce qu’une charpente et à quoi sert-elle ?</h2>
          <p className="mt-4 leading-8 text-muted-foreground">La charpente est la structure porteuse de la toiture. Elle reçoit la couverture (tôle, bac acier, tuiles) et transmet les charges aux murs et aux poteaux. Une charpente mal dimensionnée provoque des fuites, des déformations et, à terme, des désordres sur toute la construction.</p>
          <h2 className="mt-10 font-display text-2xl font-bold">Charpente bois ou charpente métallique : que choisir ?</h2>
          <p className="mt-4 leading-8 text-muted-foreground">Le bon choix dépend de la portée, des charges prévues et de l’usage des espaces couverts.</p>
           <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-left text-sm"><caption className="sr-only">Comparaison des charpentes bois et métalliques</caption><thead className="bg-muted"><tr>{['Critère', 'Charpente bois', 'Charpente métallique'].map(label => <th key={label} scope="col" className="border border-border p-4 font-semibold">{label}</th>)}</tr></thead><tbody>{charpenterie.comparison.map(([criterion, wood, metal]) => <tr key={criterion}><th scope="row" className="border border-border p-4 font-semibold">{criterion}</th><td className="border border-border p-4 text-muted-foreground">{wood}</td><td className="border border-border p-4 text-muted-foreground">{metal}</td></tr>)}</tbody></table></div>
          <p className="mt-4 leading-8 text-muted-foreground">Nous étudions votre projet avant de choisir le matériau et le type de ferme.</p>
           {charpenterie.sections.map(section => <section key={section.title} className="mt-10"><h2 className="font-display text-2xl font-bold">{section.title}</h2><p className="mt-4 leading-8 text-muted-foreground">{section.text}</p></section>)}
          <h2 className="mt-10 font-display text-2xl font-bold">Notre intervention, étape par étape</h2>
           <ol className="mt-6 space-y-6">{charpenterie.steps.map((step, i) => <li key={step.title} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{step.title}</h3><p className="mt-2 leading-7 text-muted-foreground">{step.text}</p></li>)}</ol>
          <h2 className="mt-10 font-display text-2xl font-bold">Pourquoi confier votre charpente à ENCACI ?</h2>
           <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">{charpenterie.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          <h2 className="mt-10 font-display text-2xl font-bold">Questions fréquentes sur la charpente</h2>
           <div className="mt-6 divide-y divide-border border-y border-border">{charpenterie.faq.map(({ q, a }) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}</div>
          <h2 className="mt-10 font-display text-2xl font-bold">Demandez votre devis de charpente à Abidjan</h2>
          <p className="mt-4 leading-8 text-muted-foreground">Vous avez un projet de charpente bois ou métallique ? Contactez ENCACI pour une étude de votre projet.</p>
          <Button asChild className="mt-6 rounded-none"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
          <p className="mt-8 leading-7 text-muted-foreground">Préparez votre chantier avec nos équipes de <Link to="/notre-specialite/$id" params={{ id: 'maconnerie' }} className="font-semibold text-construction underline underline-offset-4">maçonnerie</Link>, notre prestation de <Link to="/services/$id/$itemId" params={{ id: 'gros-oeuvre', itemId: 'charpente-et-couverture' }} className="font-semibold text-construction underline underline-offset-4">charpente et couverture</Link> et nos <Link to="/notre-specialite/$id" params={{ id: 'etancheite' }} className="font-semibold text-construction underline underline-offset-4">travaux d’étanchéité</Link>.</p>
        </> : electricite ? <>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{electricite.description}</p>
          <h2 className="mt-10 font-display text-2xl font-bold">Qu’est-ce que l’électricité en bâtiment ?</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{electricite.definition}</p>
          <h2 className="mt-10 font-display text-2xl font-bold">Que comprend une installation électrique complète ?</h2>
          <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-left text-sm"><caption className="sr-only">Éléments d’une installation électrique complète</caption><thead className="bg-muted"><tr><th scope="col" className="border border-border p-4 font-semibold">Élément</th><th scope="col" className="border border-border p-4 font-semibold">Rôle</th></tr></thead><tbody>{electricite.installation.map(([element, role]) => <tr key={element}><th scope="row" className="border border-border p-4 font-semibold">{element}</th><td className="border border-border p-4 text-muted-foreground">{role}</td></tr>)}</tbody></table></div>
          <h2 className="mt-10 font-display text-2xl font-bold">Notre métier d’électricien du bâtiment</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{electricite.trade}</p>
          <h2 className="mt-10 font-display text-2xl font-bold">Notre intervention, étape par étape</h2>
          <ol className="mt-6 space-y-6">{electricite.steps.map((step, i) => <li key={step.title} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{step.title}</h3><p className="mt-2 leading-7 text-muted-foreground">{step.text}</p></li>)}</ol>
          <h2 className="mt-10 font-display text-2xl font-bold">Pourquoi confier votre électricité à ENCACI ?</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">{electricite.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          <h2 className="mt-10 font-display text-2xl font-bold">Questions fréquentes sur l’électricité en bâtiment</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">{electricite.faq.map(({ q, a }) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}</div>
          <h2 className="mt-10 font-display text-2xl font-bold">Demandez votre devis d’électricité à Abidjan</h2>
          <p className="mt-4 leading-8 text-muted-foreground">Vous avez un projet d’installation électrique ? Contactez ENCACI pour une étude de votre projet.</p>
          <Button asChild className="mt-6 rounded-none"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
          <p className="mt-8 leading-7 text-muted-foreground">Coordonnez votre installation avec nos équipes de <Link to="/notre-specialite/$id" params={{ id: 'plomberie-sanitaire' }} className="font-semibold text-construction underline underline-offset-4">plomberie sanitaire</Link>, nos travaux de <Link to="/services/$id" params={{ id: 'gros-oeuvre' }} className="font-semibold text-construction underline underline-offset-4">gros œuvre</Link>, nos <Link to="/services/$id" params={{ id: 'finitions' }} className="font-semibold text-construction underline underline-offset-4">finitions</Link> et notre métier de <Link to="/notre-specialite/$id" params={{ id: 'charpenterie' }} className="font-semibold text-construction underline underline-offset-4">charpentier à Abidjan</Link>.</p>
        </> : <>
        <h2 className="section-title mt-4">Un savoir-faire dédié à ce corps de métier</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{s.description}</p>
        <h3 className="mt-10 font-display text-2xl font-bold">Notre intervention comprend</h3>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-3">
          {s.scope.map((entry) => <div key={entry} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><p className="mt-5 text-sm font-semibold leading-6">{entry}</p></div>)}
        </div>
        </>}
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
