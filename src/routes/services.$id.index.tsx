import { createFileRoute, Link, notFound, redirect } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { services } from '@/lib/site-data';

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
    const title = `${s.title} — ENCACI Abidjan et Côte d’Ivoire`;
    return { meta: [
       { title }, { name: 'description', content: `${s.description} ENCACI intervient à Abidjan et partout en Côte d’Ivoire.` },
       { property: 'og:title', content: title }, { property: 'og:description', content: `${s.description} À Abidjan et partout en Côte d’Ivoire.` },
      { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
    ] };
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
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <Link to="/services" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inverse/85 hover:text-inverse"><ArrowLeft className="size-4" /> Tous nos services</Link>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.23em] text-highlight">Domaine {s.number} / {String(services.length).padStart(2, '0')}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{s.title}</h1>
         <p className="mt-5 max-w-2xl text-lg text-inverse/90">{s.intro} À Abidjan et partout en Côte d’Ivoire.</p>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div>
        <p className="eyebrow">Notre prestation</p>
        <h2 className="section-title mt-4">Ce que nous réalisons pour vous</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">{s.description}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {s.items.map((item, i) => <Link key={item.id} to="/services/$id/$itemId" params={{ id: s.id, itemId: item.id }} className="group block border-t-2 border-primary bg-secondary p-6 transition-colors hover:bg-accent">
            <span className="font-display text-2xl font-bold text-construction">{String(i + 1).padStart(2, '0')}</span>
            <div className="mt-3 flex items-start justify-between gap-4"><h3 className="font-display text-lg font-bold">{item.title}</h3><ArrowUpRight className="size-5 shrink-0 text-construction transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
            <span className="mt-5 inline-block text-xs font-bold uppercase tracking-wide text-construction">Découvrir cette prestation</span>
          </Link>)}
        </div>
        {s.id === 'etudes-et-preparation' && <p className="mt-8 text-sm leading-7 text-muted-foreground">Vous préparez votre terrain ? Découvrez notre accompagnement pour le <Link to="/services/$id/$itemId" params={{ id: s.id, itemId: 'demarches-administratives' }} className="font-semibold text-construction underline underline-offset-4">titre foncier et l’ACD à Abidjan</Link>.</p>}
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Pourquoi choisir ENCACI ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Étude du besoin et des contraintes du site', 'Articulation des différents travaux', 'Choix techniques adaptés au projet', 'Échange sur le périmètre de l’intervention'].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250100959595" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />01 00 95 95 95</a>
      </aside>
    </div></section>

    <section className="border-t border-border"><div className="site-container grid gap-px py-8 sm:grid-cols-2">
       {prev ? <Link to="/services/$id" params={{ id: prev.id }} className="group py-4"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground"><ArrowLeft className="size-4" />Domaine précédent</span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{prev.title}</span></Link> : <span />}
       {next && <Link to="/services/$id" params={{ id: next.id }} className="group py-4 sm:text-right"><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground sm:justify-end">Domaine suivant<ArrowRight className="size-4" /></span><span className="mt-2 block font-display text-xl font-bold group-hover:text-construction">{next.title}</span></Link>}
    </div></section>
    <ContactBand />
  </main>;
}
