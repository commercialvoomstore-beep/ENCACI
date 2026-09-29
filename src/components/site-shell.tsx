import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { images, offices } from '@/lib/site-data';

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/qui-sommes-nous', label: 'Qui sommes-nous ?' },
  { to: '/services', label: 'Nos services' },
  { to: '/nos-implantations', label: 'Nos implantations' },
  { to: '/realisations', label: 'Nos réalisations' },
  { to: '/contacts', label: 'Contacts' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
    <div className="site-container flex h-20 items-center justify-between gap-5 lg:h-24">
      <Link to="/" aria-label="ECACI — Accueil" className="shrink-0"><img src={images.logo} alt="ECACI" className="h-13 w-auto max-w-32 object-contain lg:h-16 lg:max-w-40" /></Link>
      <nav aria-label="Navigation principale" className="hidden items-center gap-5 xl:gap-8 lg:flex">
        {links.map(link => <Link key={link.to} to={link.to} activeProps={{ className: 'text-primary' }} activeOptions={{ exact: true }} className="text-[11px] font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-primary xl:text-xs">{link.label}</Link>)}
      </nav>
      <a href="tel:+2250100959595" className="hidden items-center gap-2 whitespace-nowrap text-sm font-bold text-primary xl:inline-flex"><Phone className="size-4" />01 00 95 95 95</a>
      <Button asChild className="hidden h-10 rounded-none bg-primary px-5 font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary/90 lg:inline-flex"><Link to="/contacts">Parlons de votre projet <ArrowUpRight /></Link></Button>
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(v => !v)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</Button>
    </div>
    {open && <nav aria-label="Navigation mobile" className="border-t border-border bg-background px-6 py-3 lg:hidden">{links.map(link => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="block border-b border-border py-3 text-sm font-semibold uppercase">{link.label}</Link>)}</nav>}
  </header>;
}

export function SiteFooter() {
  return <footer className="bg-ink text-inverse"><div className="site-container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
    <div className="lg:col-span-1"><Link to="/" className="inline-block bg-background p-2"><img src={images.logo} alt="ECACI" className="h-14 w-auto" /></Link><p className="mt-5 max-w-xs text-sm leading-7 text-inverse-muted">Nous bâtissons des ouvrages sur-mesure en Côte d’Ivoire et au Sénégal, avec exigence et engagement.</p></div>
    <div><h3 className="mb-6 text-sm font-bold uppercase tracking-widest">Navigation</h3><div className="grid gap-3">{links.map(link => <Link key={link.to} to={link.to} className="text-sm text-inverse-muted hover:text-inverse">{link.label}</Link>)}</div></div>
    <div><h3 className="mb-6 text-sm font-bold uppercase tracking-widest">Horaires</h3><p className="text-sm leading-8 text-inverse-muted">Lundi – Vendredi<br /><strong className="text-inverse">08H00 – 16H30</strong><br />Samedi<br /><strong className="text-inverse">09H00 – 13H00</strong></p></div>
    <div><h3 className="mb-6 text-sm font-bold uppercase tracking-widest">Nous trouver</h3>{offices.map(o => <div key={o.country} className="mb-5 text-sm text-inverse-muted"><strong className="text-inverse">{o.country}</strong><p className="mt-1 leading-6">{o.city} · {o.address}</p>{o.phones[0] && <a className="hover:text-inverse" href={`tel:${o.phones[0].href}`}>{o.phones[0].label}</a>}</div>)}<a href="mailto:contact@ecaci.com" className="text-sm hover:underline">contact@ecaci.com</a></div>
  </div><div className="border-t border-inverse/15"><div className="site-container flex flex-wrap justify-between gap-3 py-5 text-xs text-inverse-muted"><span>© 2026 ECACI. Tous droits réservés.</span><span>Abidjan · Dakar</span></div></div></footer>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <section className="bg-secondary py-16 md:py-24"><div className="site-container"><p className="eyebrow">{eyebrow}</p><h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>{description && <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{description}</p>}</div></section>;
}

export function ContactBand() {
  return <section className="bg-primary py-16 text-primary-foreground"><div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/75">Construisons ensemble</p><h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Vous avez un projet immobilier ?</h2><p className="mt-3 text-primary-foreground/85">Appelez-nous au 01 00 95 95 95 ou écrivez-nous : parlons-en.</p></div><div className="flex flex-wrap gap-3"><Button asChild className="h-12 shrink-0 rounded-none bg-background px-6 font-bold text-foreground hover:bg-background/90"><Link to="/contacts">Contactez-nous <ArrowUpRight /></Link></Button><Button asChild variant="outline" className="h-12 shrink-0 rounded-none border-primary-foreground/60 bg-transparent px-6 font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href="tel:+2250100959595"><Phone className="size-4" />01 00 95 95 95</a></Button></div></div></section>;
}

export function OfficeCard({ office }: { office: typeof offices[number] }) {
  return <div className="border-t-2 border-primary py-6"><p className="eyebrow">ECACI {office.country}</p><h3 className="mt-3 font-display text-3xl font-bold">{office.city}</h3><div className="mt-5 space-y-4 text-sm text-muted-foreground"><p className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" />{office.address}</p>{office.phones.map(p => <a key={p.href} href={`tel:${p.href}`} className="flex items-center gap-3 hover:text-primary"><Phone className="size-5 text-primary" />{p.label}</a>)}<a href="mailto:contact@ecaci.com" className="flex items-center gap-3 hover:text-primary"><Mail className="size-5 text-primary" />contact@ecaci.com</a></div></div>;
}
