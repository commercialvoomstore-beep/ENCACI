import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { serviceCount, services } from '@/lib/site-data';
export const Route = createFileRoute('/services/')({ head: () => ({ meta: [
  { title: 'Nos services — ENCACI Abidjan et Côte d’Ivoire' }, { name: 'description', content: `Découvrez les ${serviceCount} prestations de construction et d’aménagement d’ENCACI à Abidjan et partout en Côte d’Ivoire, réparties en six domaines.` },
  { property: 'og:title', content: 'Nos services — ENCACI Abidjan et Côte d’Ivoire' }, { property: 'og:description', content: 'Études, gros œuvre, second œuvre, finitions et extérieur à Abidjan et partout en Côte d’Ivoire.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Services });
function Services() {
  return <main>
    <PageIntro eyebrow="Expertises / ENCACI" title="Construire et aménager, étape par étape." description="À Abidjan et partout en Côte d’Ivoire, ENCACI propose des prestations de construction et d’aménagement, des études préalables aux finitions, aux aménagements extérieurs et à l’entretien. Explorez les six domaines pour identifier les travaux adaptés à votre projet." />
    <section className="section-pad"><div className="site-container grid gap-6 md:grid-cols-2 lg:grid-cols-6">
      {services.map(s => <Link key={s.id} to="/services/$id" params={{ id: s.id }} className="group flex h-full flex-col border border-border bg-background lg:col-span-2">
        <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
        <div className="flex flex-1 flex-col p-6"><p className="eyebrow">Domaine {s.number} / {String(services.length).padStart(2, '0')}</p><h2 className="mt-3 font-display text-2xl font-bold">{s.title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{s.description}</p><p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted-foreground">{s.items.length} prestations</p><span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Voir le service <ArrowUpRight className="size-4" /></span></div>
      </Link>)}
    </div><p className="mt-8 text-sm leading-7 text-muted-foreground">Votre projet commence sur le terrain ? Découvrez le <Link to="/services/$id/$itemId" params={{ id: 'gros-oeuvre', itemId: 'terrassement' }} className="font-semibold text-construction underline underline-offset-4">terrassement et nivellement à Abidjan</Link>.</p></section><ContactBand />
  </main>;
}
