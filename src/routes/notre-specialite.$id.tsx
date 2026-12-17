import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { ZonesBlock } from '@/components/zones-block';
import { specialties, services } from '@/lib/site-data';
import { newSpecialtyContent, newSpecialtyMeta, newSpecialtyLinks, newSpecialtyAlt } from '@/lib/new-specialties';
import {
  charpenterieContent, electriciteContent, plomberieContent, menuiserieContent, etancheiteContent,
  vitrerieContent, platrerieContent, ferraillageContent, maconnerieContent, ferronnerieContent, peintureContent, coffreurBoiseurContent, type SpecialtyRichContent,
} from '@/lib/specialty-content';

const SITE_URL = 'https://www.encaci.ci';

const specialtyContent: Record<string, SpecialtyRichContent> = {
  charpenterie: charpenterieContent,
  'electricite-du-batiment': electriciteContent,
  'plomberie-sanitaire': plomberieContent,
  menuiserie: menuiserieContent,
  etancheite: etancheiteContent,
  'vitrerie-miroiterie': vitrerieContent,
  'platrerie-faux-plafonds': platrerieContent,
  ferraillage: ferraillageContent,
  maconnerie: maconnerieContent,
  ferronnerie: ferronnerieContent,
  'peintre-en-batiment': peintureContent,
  'coffreur-boiseur': coffreurBoiseurContent,
  ...newSpecialtyContent,
};

const specialtyMeta: Record<string, { title: string; description: string }> = {
  ...newSpecialtyMeta,
  'coffreur-boiseur': { title: 'Coffreur-boiseur à Abidjan | Coffrage béton - ENCACI', description: coffreurBoiseurContent.metaDescription },
  charpenterie: { title: 'Charpentier à Abidjan | Charpente métallique et bois', description: 'Une charpente métallique ou bois à Abidjan ? Étude, montage et contrôle avant couverture partout en Côte d’Ivoire.' },
  'electricite-du-batiment': { title: 'Électricité du bâtiment à Abidjan | ENCACI', description: 'Installation électrique de bâtiment à Abidjan : circuits, tableaux, câblage et essais avant mise en service partout en Côte d’Ivoire.' },
  'plomberie-sanitaire': { title: 'Plombier à Abidjan | Plomberie sanitaire', description: 'Plomberie sanitaire à Abidjan : eau froide et chaude, évacuations, raccordements et essais d’étanchéité avant mise en service, partout en Côte d’Ivoire.' },
  ferraillage: { title: 'Ferrailleur à Abidjan | Ferraillage béton armé', description: 'Armatures de fondations, poteaux, poutres et dalles à Abidjan : façonnage selon plans et contrôle avant coulage, partout en Côte d’Ivoire.' },
  maconnerie: { title: 'Maçon à Abidjan | Travaux de maçonnerie', description: 'Murs, poteaux, fondations et soubassement à Abidjan : élévation conforme aux plans, niveaux et aplombs contrôlés, partout en Côte d’Ivoire.' },
  ferronnerie: { title: 'Ferronnier à Abidjan | Garde-corps, grilles et portails', description: 'Garde-corps, grilles de protection et portails sur mesure à Abidjan : fabrication, pose et finitions soignées, partout en Côte d’Ivoire.' },
  'platrerie-faux-plafonds': { title: 'Faux plafond et plâtrerie à Abidjan', description: 'Faux plafond et enduits au plâtre à Abidjan : supports préparés, surfaces dressées pour une peinture impeccable, partout en Côte d’Ivoire.' },
  'peintre-en-batiment': { title: 'Peintre en bâtiment à Abidjan | Peinture intérieure et façade', description: 'Peinture intérieure et extérieure à Abidjan : préparation des murs, impression et finitions soignées, partout en Côte d’Ivoire.' },
  carrelage: { title: 'Carreleur à Abidjan | Pose de carrelage', description: 'Carrelage de sols et murs à Abidjan : calepinage, pose précise, joints soignés. Faïence, grès et carrelage partout en Côte d’Ivoire.' },
  plaquisterie: { title: 'Plaquiste, placo à Abidjan | Cloisons et plafonds', description: 'Cloisons et plafonds en plaques de plâtre à Abidjan : ossature, joints, isolation adaptée à chaque pièce, partout en Côte d’Ivoire.' },
  menuiserie: { title: 'Menuiserie aluminium, bois et PVC à Abidjan', description: 'Portes, fenêtres et placards sur mesure à Abidjan : aluminium, bois ou PVC, mesures prises sur site, pose et réglage partout en Côte d’Ivoire.' },
  etancheite: { title: 'Étanchéité à Abidjan | Toiture et terrasse', description: 'Protégez votre toiture ou terrasse des infiltrations à Abidjan : étude et pose d’étanchéité partout en Côte d’Ivoire.' },
  'vitrerie-miroiterie': { title: 'Vitrier à Abidjan | Vitres, miroirs, baies vitrées', description: 'Vitres, miroirs et baies vitrées sur mesure à Abidjan et en Côte d’Ivoire : prise de mesures et pose.' },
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
    const content = specialtyContent[s.id];
    const meta = specialtyMeta[s.id];
    const title = meta?.title ?? (content ? `${content.h1}, Côte d’Ivoire | ENCACI` : `${s.metaTitle} | ENCACI`);
    const description = meta?.description ?? content?.metaDescription ?? `${s.summary} ENCACI met à votre disposition des ${s.role.toLocaleLowerCase('fr')} qualifiés à Abidjan et partout en Côte d’Ivoire.`;
    const pageOrigin = SITE_URL;
    const url = `${pageOrigin}/notre-specialite/${s.id}`;
    const imageUrl = s.image.startsWith('http') ? s.image : `${pageOrigin}${s.image}`;
    const imageAlt = newSpecialtyAlt[s.id] ?? `${s.role} à Abidjan : ${s.title}`;
    return { meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:url', content: url }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
      { property: 'og:image', content: imageUrl }, { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: imageUrl },
    ], links: [{ rel: 'canonical', href: url }], scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
        name: s.role, serviceType: s.title, description: content?.description ?? s.description,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${pageOrigin}/`, telephone: '+2250757596805' },
        areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
        url, image: { '@type': 'ImageObject', url: imageUrl, caption: imageAlt },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: `Interventions ${s.role}`, itemListElement: s.scope.map((entry) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: entry } })) },
      }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${pageOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Notre spécialité', item: `${pageOrigin}/notre-specialite` },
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
  const content = specialtyContent[s.id];
  const links = (newSpecialtyLinks[s.id] ?? []).filter(([sid, iid]) => services.some(sv => sv.id === sid && sv.items.some(it => it.id === iid)) || sid === 'notre-specialite');
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={s.image} alt={newSpecialtyAlt[s.id] ?? `${s.role} à Abidjan : ${s.title}`} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <Link to="/notre-specialite" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inverse/85 hover:text-inverse"><ArrowLeft className="size-4" /> Notre spécialité</Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.23em] text-highlight">Notre spécialité</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{content?.h1 ?? s.title}</h1>
        <p className="mt-4 text-sm font-bold uppercase tracking-wide text-highlight">{s.role}</p>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">{s.summary} À Abidjan et partout en Côte d’Ivoire.</p>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        {content ? <>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{content.description}</p>
          <h2 className="mt-10 font-display text-2xl font-bold">{content.definitionHeading}</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{content.definitionText}</p>
          <h2 className="mt-10 font-display text-2xl font-bold">{content.tableHeading}</h2>
          <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-left text-sm"><caption className="sr-only">{content.tableHeading}</caption><thead className="bg-muted"><tr>{content.tableHeaders.map(label => <th key={label} scope="col" className="border border-border p-4 font-semibold">{label}</th>)}</tr></thead><tbody>{content.tableRows.map((row) => <tr key={row[0]}><th scope="row" className="border border-border p-4 font-semibold">{row[0]}</th>{row.slice(1).map((cell, i) => <td key={i} className="border border-border p-4 text-muted-foreground">{cell}</td>)}</tr>)}</tbody></table></div>
          {content.tableNote && <p className="mt-4 leading-8 text-muted-foreground">{content.tableNote}</p>}
          {content.sections.map(section => <section key={section.title} className="mt-10"><h2 className="font-display text-2xl font-bold">{section.title}</h2><p className="mt-4 leading-8 text-muted-foreground">{section.text}</p></section>)}
          <h2 className="mt-10 font-display text-2xl font-bold">Notre intervention, étape par étape</h2>
          <ol className="mt-6 space-y-6">{content.steps.map((step, i) => <li key={step.title} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{step.title}</h3><p className="mt-2 leading-7 text-muted-foreground">{step.text}</p></li>)}</ol>
          <h2 className="mt-10 font-display text-2xl font-bold">Pourquoi nous confier ce métier ?</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">{content.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
          <h2 className="mt-10 font-display text-2xl font-bold">{content.faqHeading}</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">{content.faq.map(({ q, a }) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}</div>
          <ZonesBlock subject={s.title} />
          <h2 className="mt-10 font-display text-2xl font-bold">{content.quoteHeading}</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{content.quoteText}</p>
          <Button asChild className="mt-6 rounded-none"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        </> : <>
        <h2 className="section-title mt-4">Un savoir-faire dédié à ce corps de métier</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{s.description}</p>
        <h3 className="mt-10 font-display text-2xl font-bold">Notre intervention comprend</h3>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-3">
          {s.scope.map((entry) => <div key={entry} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><p className="mt-5 text-sm font-semibold leading-6">{entry}</p></div>)}
        </div>
        </>}
        {s.id === 'electricite-du-batiment' && <p className="mt-10 leading-8 text-muted-foreground">Vous cherchez un électricien pour une installation neuve, une rénovation ou une mise en sécurité ? Consultez notre page <Link to="/electricien-abidjan" className="font-semibold text-construction underline underline-offset-4">électricien à Abidjan</Link>.</p>}
        {s.id === 'coffreur-boiseur' && <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Les métiers et travaux liés au coffrage</h2>
          <p className="mt-4 leading-8 text-muted-foreground">Le coffrage s’appuie sur une <Link to="/services/$id/$itemId" params={{ id: 'etudes-et-preparation', itemId: 'etude-structure-beton-arme' }} className="font-semibold text-construction underline underline-offset-4">étude de structure en béton armé</Link>. Il se coordonne avec le <Link to="/notre-specialite/$id" params={{ id: 'ferraillage' }} className="font-semibold text-construction underline underline-offset-4">ferraillage</Link> et la <Link to="/notre-specialite/$id" params={{ id: 'maconnerie' }} className="font-semibold text-construction underline underline-offset-4">maçonnerie</Link>.</p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-muted-foreground">
            <li><Link to="/services/$id/$itemId" params={{ id: 'gros-oeuvre', itemId: 'fondations' }} className="font-semibold text-construction underline underline-offset-4">Fondations : semelles et ouvrages enterrés</Link></li>
            <li><Link to="/services/$id/$itemId" params={{ id: 'gros-oeuvre', itemId: 'ossature-beton-arme' }} className="font-semibold text-construction underline underline-offset-4">Ossature béton armé : poteaux, poutres et chaînages</Link></li>
            <li><Link to="/services/$id/$itemId" params={{ id: 'gros-oeuvre', itemId: 'planchers-et-escaliers' }} className="font-semibold text-construction underline underline-offset-4">Planchers, dalles et escaliers en béton</Link></li>
          </ul>
        </section>}
        {links.length > 0 && <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-display text-2xl font-bold">Prestations et métiers liés</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {links.map(([sid, iid, label]) => <li key={`${sid}/${iid}`}>{sid === 'notre-specialite'
              ? <Link to="/notre-specialite/$id" params={{ id: iid }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link>
              : <Link to="/services/$id/$itemId" params={{ id: sid, itemId: iid }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link>}</li>)}
          </ul>
        </section>}
        {newSpecialtyAlt[s.id] && <figure className="mt-10 overflow-hidden"><img src={s.image} alt={newSpecialtyAlt[s.id]} width={1600} height={800} loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" /><figcaption className="mt-3 text-sm text-muted-foreground">{s.role} à Abidjan et partout en Côte d’Ivoire : {s.summary.toLocaleLowerCase('fr')}</figcaption></figure>}
        <p className="mt-10 text-sm leading-7 text-muted-foreground">Ce métier intervient le plus souvent en lien avec nos autres corps de métier. Découvrez l’ensemble de <Link to="/services" className="font-semibold text-construction underline underline-offset-4">nos services de construction à Abidjan</Link> ou revenez à <Link to="/notre-specialite" className="font-semibold text-construction underline underline-offset-4">notre spécialité</Link>.</p>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin de ce métier ?</h2>
        <p className="mt-4 text-sm leading-7 text-inverse-muted">Échangeons sur votre projet pour définir précisément le périmètre de l’intervention de nos {s.role.toLocaleLowerCase('fr')}.</p>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>

    <section className="border-t border-border"><div className="site-container grid gap-px py-8 sm:grid-cols-2">
      {prev ? <Link to="/notre-specialite/$id" params={{ id: prev.id }} className="group py-4"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground"><ArrowLeft className="size-4" />Métier précédent</span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{prev.title}</span></Link> : <span />}
      {next && <Link to="/notre-specialite/$id" params={{ id: next.id }} className="group py-4 sm:text-right"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground sm:justify-end">Métier suivant<ArrowRight className="size-4" /></span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{next.title}</span></Link>}
    </div></section>
    <ContactBand />
  </main>;
}
