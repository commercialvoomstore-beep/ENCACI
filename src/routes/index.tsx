import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, DraftingCompass, LayoutGrid, MapPin, Phone, Ruler, HardHat, Paintbrush, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import { images, services } from '@/lib/site-data';
import heroSlide2 from '@/assets/ecaci-hero-slide-2.jpg';
import heroSlide3 from '@/assets/ecaci-hero-slide-3.jpg';

const heroSlides = [
  {
    src: images.hero, alt: 'Professionnels du bâtiment sur un chantier en Côte d’Ivoire', position: 'object-[72%_center] md:object-center',
    title: 'Construction et aménagement en Côte d’Ivoire',
    text: 'De l’étude de votre projet aux derniers aménagements, ECACI vous accompagne à chaque étape de vos travaux.',
  },
  {
    src: heroSlide2, alt: 'Ouvriers maçons en gilets de sécurité sur une construction résidentielle à Abidjan', position: 'object-[55%_center] md:object-center',
    title: 'Un chantier maîtrisé, du terrain à la structure.',
    text: 'Terrassement, fondations, élévation des murs et couverture : nous conduisons le gros œuvre dans le respect des plans et des délais.',
  },
  {
    src: heroSlide3, alt: 'Ingénieurs d’ECACI étudiant les plans d’un ouvrage à Abidjan', position: 'object-[67%_center] md:object-center',
    title: 'Des études précises pour des projets réalisables.',
    text: 'Plans architecturaux, notes de calcul et dossiers administratifs : chaque décision technique est anticipée avant le premier coup de pelle.',
  },
];

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'ECACI — Construction et aménagement en Côte d’Ivoire' },
    { name: 'description', content: 'ECACI, Entreprise de Construction et d’Aménagement en Côte d’Ivoire, à Abidjan : études, gros œuvre, second œuvre, finitions et agencement.' },
    { property: 'og:title', content: 'ECACI — Construction et aménagement en Côte d’Ivoire' },
    { property: 'og:description', content: 'Découvrez les services de construction et d’aménagement d’ECACI à Abidjan.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});

function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const root = mainRef.current;
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-scroll-reveal]'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      target.classList.add('home-reveal');
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);

  return <main ref={mainRef}>
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-ink text-inverse md:min-h-[580px]">
      {heroSlides.map((s, i) => <img key={s.src} src={s.src} alt={s.alt} width={1600} height={900} fetchPriority={i === 0 ? 'high' : undefined} aria-hidden={i === slide ? undefined : true} className={`absolute inset-0 h-full w-full object-cover ${s.position} transition-opacity duration-1000 motion-reduce:transition-none ${i === slide ? 'opacity-100' : 'opacity-0'}`} />)}
      <div className="absolute bottom-4 right-4 z-20 flex gap-1 sm:bottom-6 sm:right-6" role="group" aria-label="Photos d’accueil">
        {heroSlides.map((s, i) => <Button key={s.src} variant="ghost" size="icon" type="button" aria-label={`Voir la photo ${i + 1}`} aria-pressed={i === slide} onClick={() => setSlide(i)} className="h-10 w-10 rounded-none p-0 hover:bg-transparent" ><span className={`block h-2 rounded-full transition-all duration-300 ${i === slide ? 'w-7 bg-primary' : 'w-2 bg-inverse/60 group-hover:bg-inverse'}`} /></Button>)}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-home-shade" />
      <div className="site-container relative z-10 w-full py-8 min-[360px]:py-16 sm:py-20"><div key={slide} className="hero-copy-fade max-w-[570px]">
        <p className="flex items-center gap-3 text-xs font-bold uppercase text-inverse"><span className="h-1 w-8 bg-primary" /> ECACI · Abidjan, Côte d’Ivoire</p>
        <h1 className="mt-5 font-display text-3xl font-bold leading-[1.12] min-[360px]:mt-7 min-[360px]:text-4xl sm:text-5xl md:text-6xl">{heroSlides[slide]?.title}</h1>
        <p className="mt-4 max-w-lg text-base font-medium leading-7 text-inverse min-[360px]:mt-6 md:text-lg">{heroSlides[slide]?.text}</p>
        <div className="mt-6 flex flex-wrap gap-3 min-[360px]:mt-9"><Button asChild className="h-12 rounded-none bg-primary px-6 text-xs font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/services">Nos services <ArrowRight className="size-4" /></Link></Button><Button asChild className="h-12 rounded-none bg-background px-6 text-xs font-bold uppercase text-foreground hover:bg-background/90"><Link to="/qui-sommes-nous">Découvrir ECACI <ArrowUpRight className="size-4" /></Link></Button></div>
      </div></div>
    </section>

    <section className="border-b border-border bg-background"><div className="site-container grid gap-0 sm:grid-cols-3">
      {[{ icon: DraftingCompass, title: 'Études & conception', detail: 'Préparer un projet adapté à votre terrain et à vos besoins.' }, { icon: Building2, title: 'Construction', detail: 'Du gros œuvre aux installations et finitions du bâtiment.' }, { icon: LayoutGrid, title: 'Aménagement', detail: 'Organiser les espaces intérieurs et extérieurs selon leurs usages.' }].map((step, i) => <div data-scroll-reveal key={step.title} className="flex items-start gap-4 border-b border-border py-8 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"><step.icon className="mt-1 size-8 shrink-0 text-construction" strokeWidth={1.5} /><div><span className="text-xs font-bold text-construction">0{i + 1}</span><h2 className="mt-1 font-display text-base font-bold">{step.title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.detail}</p></div></div>)}</div></section>

    <section className="bg-primary py-11 text-primary-foreground"><div className="site-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase">Bienvenue chez ECACI</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Un interlocuteur pour construire et aménager.</h2></div><Button asChild className="h-11 shrink-0 rounded-none bg-background px-6 text-xs font-bold uppercase text-foreground hover:bg-background/90"><Link to="/contacts">Parlons de votre projet <ArrowUpRight className="size-4" /></Link></Button></div></section>

    <section className="section-pad"><div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20"><div data-scroll-reveal className="relative"><img src={images.about} alt="Exemple d’aménagement intérieur contemporain" loading="lazy" className="aspect-[4/3] w-full object-cover" /><span className="absolute bottom-0 left-0 bg-primary px-7 py-4 font-display text-lg font-bold text-primary-foreground">ECACI · Abidjan</span></div><div data-scroll-reveal><p className="eyebrow">L’entreprise</p><h2 className="section-title mt-4">Bâtir des espaces adaptés à vos projets.</h2><p className="mt-6 leading-8 text-muted-foreground">Implantée à Angré Star 14, Abidjan, ECACI intervient dans la construction et l’aménagement en Côte d’Ivoire. Notre offre couvre la préparation du projet, la réalisation du bâtiment et l’organisation de ses espaces.</p><p className="mt-4 leading-8 text-muted-foreground">Nous abordons les travaux dans leur ensemble, en tenant compte du terrain, des usages attendus et des choix techniques propres à chaque ouvrage.</p><Button asChild className="mt-8 h-11 rounded-none bg-primary px-6 text-xs font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/qui-sommes-nous">Qui sommes-nous ? <ArrowRight className="size-4" /></Link></Button></div></div></section>

    <section className="section-pad border-y border-border bg-secondary"><div className="site-container">
      <div data-scroll-reveal className="max-w-3xl"><p className="eyebrow">De l’idée à la réalisation</p><h2 className="section-title mt-4">Un projet pensé dans son ensemble.</h2><p className="mt-5 leading-8 text-muted-foreground">Un bâtiment réussi se prépare bien avant le premier coup de pelle. Chaque phase a ses décisions, ses contraintes et ses intervenants : les anticiper permet de garder une ligne cohérente du plan jusqu’aux derniers détails.</p></div>
      <div className="mt-12 grid gap-x-8 gap-y-0 md:grid-cols-2 xl:grid-cols-5">
        {[{ icon: Ruler, number: '01', title: 'Définir le besoin', detail: 'Étudier le terrain, les usages et les espaces souhaités pour établir des plans et préciser les solutions techniques.', href: '/services/etudes-et-preparation' }, { icon: HardHat, number: '02', title: 'Élever l’ouvrage', detail: 'Préparer le terrain, réaliser les fondations, la structure et la couverture selon les caractéristiques du projet.', href: '/services/gros-oeuvre' }, { icon: ClipboardCheck, number: '03', title: 'Installer les équipements', detail: 'Organiser les réseaux, les cloisons et les équipements en coordonnant les interventions techniques.', href: '/services/second-oeuvre' }, { icon: Paintbrush, number: '04', title: 'Apporter les finitions', detail: 'Poser les revêtements, réaliser la peinture et installer les menuiseries intérieures.', href: '/services/finitions' }, { icon: LayoutGrid, number: '05', title: 'Aménager les espaces', detail: 'Agencer les espaces intérieurs et extérieurs selon les usages de votre projet.', href: '/services/amenagement-et-decoration' }].map(phase => <div data-scroll-reveal key={phase.number} className="border-t-2 border-foreground/20 py-7 md:py-8"><div className="flex items-center justify-between"><phase.icon className="size-8 text-construction" strokeWidth={1.5} /><span className="text-sm font-bold text-construction">{phase.number} / 05</span></div><h3 className="mt-7 font-display text-xl font-bold">{phase.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{phase.detail}</p><Link to={phase.href} className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase text-construction hover:underline">Voir cette étape <ArrowUpRight className="size-4" /></Link></div>)}
      </div>
    </div></section>

    <section className="section-pad bg-background"><div className="site-container"><div data-scroll-reveal className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Nos domaines d’intervention</p><h2 className="section-title mt-4">Nos services</h2><p className="mt-4 max-w-xl leading-7 text-muted-foreground">Cinq étapes et 22 prestations pour répondre aux besoins de construction et d’aménagement de votre projet.</p></div><Button asChild variant="link" className="p-0 font-bold text-construction"><Link to="/services">Tous nos services <ArrowUpRight /></Link></Button></div><div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">{services.map(s => <Link data-scroll-reveal to="/services/$id" params={{ id: s.id }} key={s.id} className="group flex h-full flex-col bg-secondary"><div className="aspect-[4/3] overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="flex flex-1 flex-col border-b-4 border-primary p-6"><span className="text-xs font-bold text-construction">ÉTAPE {s.number} / 05</span><h3 className="mt-3 font-display text-xl font-bold leading-7">{s.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{s.intro}</p><span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold uppercase text-construction">Découvrir <ArrowUpRight className="size-4" /></span></div></Link>)}</div></div></section>
    <section className="bg-background"><div className="site-container py-16 md:py-24">
      <div data-scroll-reveal>
        <p className="eyebrow">Nous trouver</p>
        <h2 className="section-title mt-4">ECACI, au cœur d’Angré.</h2>
        <p className="mt-6 leading-8 text-muted-foreground">Notre siège se situe à Angré Star 14, Abidjan. Passez nous rencontrer pour échanger sur votre projet ou contactez-nous directement par téléphone.</p>
        <div className="mt-8 space-y-4">
          <p className="flex items-start gap-3 text-sm text-muted-foreground"><MapPin className="mt-0.5 size-5 shrink-0 text-construction" /><span><strong className="text-foreground">ECACI · Abidjan, Côte d’Ivoire</strong><br />Angré Star 14</span></p>
          <a href="tel:+2250100959595" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-construction"><Phone className="size-5 shrink-0 text-construction" />01 00 95 95 95</a>
        </div>
        <Button asChild variant="outline" className="mt-8 h-11 rounded-none border-construction px-6 text-xs font-bold uppercase text-construction hover:bg-construction hover:text-primary-foreground"><a href="https://www.google.com/maps/search/?api=1&query=Angré+Star+14,+Abidjan" target="_blank" rel="noreferrer">Itinéraire <ArrowUpRight className="size-4" /></a></Button>
      </div>
    </div>
    <div className="relative">
      <iframe title="Localisation d’ECACI — Angré Star 14, Abidjan" src="https://www.google.com/maps?q=loc:5.381176,-3.970167&z=17&hl=fr&output=embed" className="block h-[50svh] min-h-[380px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-[calc(100%+6px)] flex-col items-center">
        <span className="whitespace-nowrap bg-primary px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground shadow-lg">ECACI</span>
        <span className="size-0 border-x-8 border-t-8 border-x-transparent border-t-primary" />
      </div>
    </div>
    </section>
    <ContactBand />
  </main>;
}
