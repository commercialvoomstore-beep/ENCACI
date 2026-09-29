import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { services } from '@/lib/site-data';
export const Route = createFileRoute('/services')({ head: () => ({ meta: [
  { title: 'Nos services — ECACI' }, { name: 'description', content: 'De la conception architecturale à l’aménagement clé en main : découvrez les cinq étapes de construction ECACI.' },
  { property: 'og:title', content: 'Nos services — ECACI' }, { property: 'og:description', content: 'Études, gros œuvre, second œuvre, finitions, aménagement et décoration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Services });
function Services() {
  return <main>
    <PageIntro eyebrow="Expertises / ECACI" title="Une offre intégrée, de l’étude à la livraison." description="ECACI prend en charge l’ensemble des corps d’état pour vous garantir cohérence technique, maîtrise des coûts et respect des délais." />
    <section className="section-pad"><div className="site-container space-y-20 md:space-y-28">
      {services.map((s, i) => <article id={s.id} key={s.id} className="scroll-mt-24 border-t border-border pt-10 md:pt-14">
        <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-20">
          <div className={i % 2 ? 'lg:order-2' : ''}><img src={s.image} alt={`Illustration : ${s.title.toLowerCase()}`} className="aspect-[4/3] w-full object-cover" /></div>
          <div><p className="eyebrow">Étape {s.number} / 05</p><h2 className="section-title mt-4">{s.title}</h2><p className="mt-5 text-xl font-semibold">{s.intro}</p><p className="mt-4 leading-8 text-muted-foreground">{s.description}</p>
            <ul className="mt-7 divide-y divide-border border-t border-border">{s.items.map(item => <li key={item.title} className="py-4"><h3 className="font-display text-base font-bold">{item.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.detail}</p></li>)}</ul>
            <Button asChild variant="link" className="mt-5 p-0 font-bold uppercase text-primary"><Link to="/contacts">Parlons de votre projet <ArrowUpRight /></Link></Button>
          </div>
        </div>
      </article>)}
    </div></section><ContactBand />
  </main>;
}
