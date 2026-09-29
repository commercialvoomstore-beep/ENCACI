import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { services } from '@/lib/site-data';
export const Route = createFileRoute('/services/')({ head: () => ({ meta: [
  { title: 'Nos services — ECACI' }, { name: 'description', content: 'De la conception architecturale à l’aménagement clé en main : découvrez les cinq étapes de construction ECACI.' },
  { property: 'og:title', content: 'Nos services — ECACI' }, { property: 'og:description', content: 'Études, gros œuvre, second œuvre, finitions, aménagement et décoration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Services });
function Services() {
  return <main>
    <PageIntro eyebrow="Expertises / ECACI" title="Une offre intégrée, de l’étude à la livraison." description="ECACI prend en charge l’ensemble des corps d’état pour vous garantir cohérence technique, maîtrise des coûts et respect des délais." />
    <section className="section-pad"><div className="site-container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map(s => <Link key={s.id} to="/services/$id" params={{ id: s.id }} className="group block border border-border bg-background">
        <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
        <div className="p-6"><p className="eyebrow">Étape {s.number} / 05</p><h2 className="mt-3 font-display text-2xl font-bold">{s.title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{s.description}</p><p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted-foreground">{s.items.length} prestations</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">Voir le service <ArrowUpRight className="size-4" /></span></div>
      </Link>)}
    </div></section><ContactBand />
  </main>;
}
