import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { specialties } from '@/lib/site-data';

export const Route = createFileRoute('/notre-specialite/')({ head: () => ({ meta: [
  { title: 'Notre spécialité — Métiers du bâtiment ENCACI à Abidjan' }, { name: 'description', content: 'Découvrez les corps de métier d’ENCACI : charpenterie, électricité, plomberie, menuiserie, étanchéité, vitrerie, plaquisterie, carrelage, plâtrerie, ferraillage et maçonnerie à Abidjan et partout en Côte d’Ivoire.' },
  { property: 'og:title', content: 'Notre spécialité — Métiers du bâtiment ENCACI' }, { property: 'og:description', content: 'Les corps de métier qui font la force d’ENCACI, à Abidjan et partout en Côte d’Ivoire.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Specialites });

function Specialites() {
  return <main>
    <PageIntro eyebrow="Métiers / ENCACI" title="Notre spécialité, ce sont nos corps de métier." description="À Abidjan et partout en Côte d’Ivoire, ENCACI s’appuie sur des équipes spécialisées par corps de métier. Chaque intervention est confiée à des professionnels formés à leur domaine, pour une exécution précise à toutes les étapes du chantier." />
    <section className="section-pad"><div className="site-container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {specialties.map(s => <Link key={s.id} to="/notre-specialite/$id" params={{ id: s.id }} className="group flex h-full flex-col border border-border bg-background">
        <div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
        <div className="flex flex-1 flex-col p-6">
          <p className="eyebrow">Métier {s.number} / {String(specialties.length).padStart(2, '0')}</p>
          <h2 className="mt-3 font-display text-2xl font-bold">{s.title}</h2>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-construction">{s.role}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{s.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold uppercase tracking-wide text-construction">Découvrir ce métier <ArrowUpRight className="size-4" /></span>
        </div>
      </Link>)}
    </div></section>
    <ContactBand />
  </main>;
}
