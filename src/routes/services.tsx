import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { services } from '@/lib/site-data';
export const Route = createFileRoute('/services')({ head: () => ({ meta: [
  { title: 'Nos services — HBTP' }, { name: 'description', content: 'Conception, bâtiment, VRD et sous-traitance : découvrez les services de construction HBTP.' },
  { property: 'og:title', content: 'Nos services — HBTP' }, { property: 'og:description', content: 'Notre savoir-faire en conception, bâtiment, VRD et sous-traitance.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Services });
function Services() { return <main><PageIntro eyebrow="Expertises / HBTP" title="Un savoir-faire complet pour vos projets." description="De la première esquisse aux dernières finitions, nous construisons avec méthode, passion et précision." /><section className="section-pad"><div className="site-container space-y-16 md:space-y-24">{services.map((s,i)=><article key={s.title} className="grid items-center gap-9 lg:grid-cols-2 lg:gap-20"><div className={i%2 ? 'lg:order-2' : ''}><img src={s.image} alt={`Travaux de ${s.title.toLowerCase()} par HBTP`} className="aspect-[4/3] w-full object-cover" /></div><div><p className="eyebrow">{s.number} / Nos services</p><h2 className="section-title mt-4">{s.title}</h2><p className="mt-5 text-xl font-semibold">{s.intro}</p><p className="mt-5 leading-8 text-muted-foreground">{s.description}</p><Button asChild variant="link" className="mt-6 p-0 font-bold uppercase text-primary"><Link to="/contacts">Parlons de votre projet <ArrowUpRight /></Link></Button></div></article>)}</div></section><ContactBand /></main> }
