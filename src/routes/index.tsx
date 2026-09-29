import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, MoveUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { images, projects, services } from '@/lib/site-data';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'ECACI — Entreprise de construction à Abidjan et Dakar' },
    { name: 'description', content: 'ECACI conçoit et bâtit vos ouvrages sur-mesure en Côte d’Ivoire et au Sénégal. Découvrez nos services et réalisations.' },
    { property: 'og:title', content: 'ECACI — Bâtir vos ouvrages sur-mesure' },
    { property: 'og:description', content: 'Entreprise de construction et de génie civil à Abidjan et Dakar.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});

function Home() {
  return <main>
    <section className="relative flex min-h-[590px] items-center overflow-hidden bg-ink text-inverse md:min-h-[690px] lg:min-h-[740px]">
      <img src={images.hero} alt="Équipe ECACI sur un chantier de construction" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-20">
        <div className="max-w-3xl"><p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.23em] text-inverse/90"><span className="h-px w-9 bg-highlight" /> Entreprise de construction · Côte d’Ivoire & Sénégal</p>
          <h1 className="mt-8 font-display text-5xl font-bold leading-[1.08] md:text-7xl lg:text-[82px]">Nous prenons soin de bâtir <span className="text-highlight">vos ouvrages</span> sur-mesure.</h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-inverse/90 md:text-lg">De la conception à la réalisation, ECACI donne vie à des projets durables, pensés pour vos ambitions.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Button asChild className="h-12 rounded-none bg-primary px-6 font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary/90"><Link to="/qui-sommes-nous">Découvrir ECACI <ArrowUpRight /></Link></Button><Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent px-6 font-bold uppercase tracking-wide text-inverse hover:bg-inverse hover:text-ink"><Link to="/realisations">Nos réalisations <ArrowRight /></Link></Button></div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 hidden bg-background px-8 py-6 text-foreground md:block"><span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Défiler pour découvrir</span><span className="ml-8 inline-block text-primary">↓</span></div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20"><div><p className="eyebrow">01 / Qui sommes-nous ?</p><h2 className="section-title mt-5">Des idées ambitieuses. <span className="text-primary">Des ouvrages durables.</span></h2><div className="mt-7 h-1 w-16 bg-primary" /></div><div className="lg:pt-9"><p className="text-xl font-semibold leading-8 md:text-2xl md:leading-9">ECACI est une entreprise de construction implantée à Abidjan, en Côte d’Ivoire, et désormais présente au Sénégal.</p><p className="mt-6 leading-8 text-muted-foreground">Portée par une équipe jeune, dynamique et engagée, nous mettons notre expertise en bâtiment et en génie civil au service d’un objectif essentiel : la satisfaction de nos clients. De la conception architecturale aux finitions et à l’aménagement, chaque projet est réalisé avec la même exigence.</p><Button asChild variant="link" className="mt-5 h-auto p-0 font-bold uppercase tracking-wide text-primary"><Link to="/qui-sommes-nous">Découvrir notre histoire <ArrowUpRight /></Link></Button></div></div></section>

    <section className="bg-ink py-16 text-inverse md:py-20"><div className="site-container"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow text-highlight">Ce qui nous anime</p><h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Notre vision</h2></div><p className="max-w-md leading-7 text-inverse-muted">Une nouvelle dynamique dans la relation avec nos clients, fondée sur des engagements concrets.</p></div><div className="mt-12 grid gap-px bg-inverse/20 sm:grid-cols-2 lg:grid-cols-4">{['Le respect de nos engagements', 'La qualité de nos prestations', 'L’expertise de nos équipes', 'L’innovation au cœur de nos activités'].map((item, i) => <div key={item} className="bg-ink px-7 py-9"><span className="font-display text-4xl font-bold text-highlight/60">0{i + 1}</span><h3 className="mt-8 max-w-48 text-lg font-semibold leading-snug">{item}</h3><Check className="mt-7 size-5 text-highlight" /></div>)}</div></div></section>

    <section className="section-pad"><div className="site-container"><div className="mb-10 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">02 / Notre savoir-faire</p><h2 className="section-title mt-4">Nos services</h2></div><Button asChild variant="link" className="p-0 font-bold uppercase tracking-wide text-primary"><Link to="/services">Tous nos services <ArrowUpRight /></Link></Button></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(s => <Link to="/services" hash={s.id} key={s.title} className="group block"><div className="aspect-[4/3] overflow-hidden bg-secondary"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="border-b border-border py-5"><div className="flex items-start justify-between"><span className="text-xs font-bold text-primary">{s.number} /</span><MoveUpRight className="size-5 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div><h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{s.intro}</p></div></Link>)}</div></div></section>

    <section className="section-pad bg-secondary"><div className="site-container"><div className="mb-10 flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">03 / Notre travail</p><h2 className="section-title mt-4">Nos réalisations</h2></div><Button asChild variant="link" className="p-0 font-bold uppercase tracking-wide text-primary"><Link to="/realisations">Toutes nos réalisations <ArrowUpRight /></Link></Button></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map(p => <Link key={p.title} to="/realisations" className="group bg-background"><div className="aspect-[4/3] overflow-hidden"><img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="p-6"><p className="text-xs font-bold uppercase tracking-widest text-primary">{p.category} · {p.client}</p><div className="mt-3 flex items-start justify-between gap-4"><h3 className="font-display text-xl font-bold leading-snug">{p.title}</h3><ArrowUpRight className="size-5 shrink-0 text-primary" /></div></div></Link>)}</div></div></section>
    <ContactBand />
  </main>;
}
