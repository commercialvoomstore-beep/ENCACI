import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUp, ArrowUpRight, Menu, X, Phone, MapPin, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { images, offices, services } from '@/lib/site-data';
import { whatsappUrl } from '@/lib/contact-links';
import headerLogo from '@/assets/encaci-logo-header.png';
import footerLogo from '@/assets/encaci-white.png';
import { seoKeywords } from '@/lib/seo-keywords';

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/notre-specialite', label: 'Nos spécialités' },
  { to: '/services', label: 'Nos services' },
  { to: '/qui-sommes-nous', label: 'Qui sommes-nous ?' },
  { to: '/contacts', label: 'Contacts' },
] as const;

const shopLink = { href: 'https://legrandbatiment.ci', label: 'Notre boutique' };

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-border bg-background">
    <div className="bg-primary text-primary-foreground"><div className="site-container flex min-h-10 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1 text-[11px] font-bold uppercase tracking-[0.08em]"><a href="mailto:contact@encaci.ci" className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80"><Mail className="size-3.5" />contact@encaci.ci</a><a href="tel:+2250100959595" className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80"><Phone className="size-3.5" />01 00 95 95 95</a></div></div>
    <div className="site-container flex h-24 items-center justify-between gap-5 md:h-28">
      <Link to="/" aria-label="ENCACI — Accueil" className="flex h-full shrink-0 items-center py-1">
        <img src={headerLogo} alt="ENCACI — Entreprise de Construction et d'Aménagement en Côte d'Ivoire" width={323} height={335} loading="eager" decoding="async" className="h-full w-auto object-contain" />
      </Link>
      <nav aria-label="Navigation principale" className="hidden h-full flex-1 items-stretch justify-center gap-4 xl:flex">
        {links.map(link => <Link key={link.to} to={link.to} activeOptions={{ exact: true }} className="relative flex items-center whitespace-nowrap text-xs font-bold uppercase tracking-[0.08em] text-foreground/75 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-construction hover:after:w-full" activeProps={{ className: 'text-construction after:w-full' }}>{link.label}</Link>)}
        <a href={shopLink.href} target="_blank" rel="noopener noreferrer" className="relative flex items-center gap-1 whitespace-nowrap border-l border-border pl-5 text-xs font-bold uppercase tracking-[0.08em] text-foreground/75 transition-colors after:absolute after:bottom-0 after:left-5 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-construction hover:after:w-[calc(100%-1.25rem)]">{shopLink.label}<ArrowUpRight className="size-3.5" aria-hidden="true" /><span className="sr-only">(nouvel onglet)</span></a>
      </nav>
      <div className="flex shrink-0 items-center gap-4">
        <Button asChild className="hidden h-11 whitespace-nowrap rounded-none bg-primary px-5 text-xs font-bold uppercase tracking-[0.08em] text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md xl:inline-flex"><Link to="/contacts">Demander un devis <ArrowUpRight className="size-4" /></Link></Button>
        <Button variant="ghost" size="icon" className="xl:hidden" onClick={() => setOpen(v => !v)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <nav aria-label="Navigation mobile" className="border-t border-border bg-background px-6 py-3 xl:hidden">{links.map(link => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="block border-b border-border py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors last:border-b-0 hover:text-construction">{link.label}</Link>)}<a href={shopLink.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center gap-1 border-t border-border py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-construction">{shopLink.label}<ArrowUpRight className="size-3.5" aria-hidden="true" /><span className="sr-only">(nouvel onglet)</span></a></nav>}
  </header>;
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl('Bonjour, je souhaite contacter le service commercial ENCACI.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp : contactez le service commercial ENCACI"
      title="Contactez le service commercial"
      className="whatsapp-float"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 shrink-0 fill-current">
        <path d="M16.04 4C9.53 4 4.25 9.28 4.25 15.79c0 2.09.55 4.13 1.6 5.93L4 28l6.44-1.79a11.9 11.9 0 0 0 5.6 1.42h.01c6.5 0 11.79-5.28 11.79-11.79 0-3.15-1.23-6.11-3.46-8.34A11.71 11.71 0 0 0 16.04 4Zm0 21.62h-.01a9.87 9.87 0 0 1-5.02-1.38l-.36-.21-3.72.99.99-3.63-.23-.37a9.83 9.83 0 0 1-1.51-5.24c0-5.44 4.43-9.87 9.87-9.87a9.8 9.8 0 0 1 6.96 2.89 9.77 9.77 0 0 1 2.88 6.98c0 5.44-4.43 9.84-9.85 9.84Zm5.41-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      </svg>
      <span>Contactez le service commercial</span>
    </a>
  );
}

export function ScrollControls() {
  const scrollTo = (top: number) => window.scrollTo({ top, behavior: 'smooth' });
  const buttonClass = 'flex size-8 items-center justify-center rounded-sm bg-primary/90 sm:size-10 md:size-11 md:rounded-none md:bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-construction focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
  return (
    <div className="scroll-controls fixed right-5 z-40 flex flex-col gap-2" role="group" aria-label="Déplacement dans la page">
      <button type="button" onClick={() => scrollTo(0)} aria-label="Aller en haut de la page" title="Haut de page" className={buttonClass}><ArrowUp className="size-4 md:size-5" aria-hidden="true" /></button>
      <button type="button" onClick={() => scrollTo(document.documentElement.scrollHeight)} aria-label="Aller en bas de la page" title="Bas de page" className={buttonClass}><ArrowDown className="size-4 md:size-5" aria-hidden="true" /></button>
    </div>
  );
}

export function SiteFooter() {
  return <footer className="bg-ink text-inverse"><div className="site-container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
    <div className="lg:col-span-1"><Link to="/" className="inline-block" aria-label="ENCACI, retour à l’accueil"><img src={footerLogo} alt="ENCACI" width={1279} height={1230} loading="lazy" decoding="async" className="h-28 w-auto max-w-full object-contain" /></Link><p className="mt-5 max-w-xs text-sm leading-7 text-inverse-muted"><strong className="font-semibold text-inverse">ENCACI</strong> — Entreprise de Construction et d’Aménagement en Côte d’Ivoire. Basée à Abidjan, ENCACI intervient à Abidjan et partout en Côte d’Ivoire.</p></div>
    <div><h3 className="mb-6 text-sm font-bold uppercase tracking-widest">Navigation</h3><div className="grid gap-3">{links.map(link => <Link key={link.to} to={link.to} className="text-sm text-inverse-muted hover:text-inverse">{link.label}</Link>)}</div></div>
    <div><h3 className="mb-6 text-sm font-bold uppercase">Nos domaines</h3><div className="grid gap-3">{services.map(service => <Link key={service.id} to="/services/$id" params={{ id: service.id }} className="text-sm text-inverse-muted hover:text-inverse">{service.title}</Link>)}</div></div>
    <div><h3 className="mb-6 text-sm font-bold uppercase">Nous trouver</h3>{offices.map(o => <div key={o.country} className="mb-5 text-sm text-inverse-muted"><strong className="text-inverse">{o.country}</strong><p className="mt-1 leading-6">{o.city} · {o.address}</p>{o.phones[0] && <a className="hover:text-inverse" href={`tel:${o.phones[0].href}`}>{o.phones[0].label}</a>}{'email' in o && o.email && <p><a className="hover:text-inverse" href={`mailto:${o.email}`}>{o.email}</a></p>}</div>)}<Link to="/contacts" className="text-sm hover:underline">Parler de votre projet <ArrowUpRight className="ml-1 inline size-4" /></Link></div>
  </div><div className="border-t border-inverse/15"><div className="site-container py-8"><h3 className="mb-4 text-sm font-bold uppercase tracking-widest">Recherches fréquentes</h3><ul className="flex flex-wrap gap-2">{seoKeywords.map(keyword => <li key={keyword} className="rounded-full border border-inverse/15 px-3 py-1 text-xs capitalize text-inverse-muted">{keyword}</li>)}</ul></div></div><div className="border-t border-inverse/15"><div className="site-container flex flex-wrap justify-between gap-3 py-5 text-xs text-inverse-muted"><span>© 2026 ENCACI. Tous droits réservés.</span><span>Angré Star 14, Abidjan · Côte d’Ivoire</span></div></div></footer>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <section className="border-b-4 border-primary bg-secondary py-16 md:py-24"><div className="site-container"><p className="eyebrow">{eyebrow}</p><h1 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">{title}</h1>{description && <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{description}</p>}</div></section>;
}

export function ContactBand() {
   return <section className="bg-primary py-16 text-primary-foreground"><div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase">Votre projet, notre engagement</p><h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Un projet de construction ou d’aménagement ?</h2><p className="mt-3">À Abidjan et partout en Côte d’Ivoire, échangeons sur vos besoins au 01 00 95 95 95 pour définir le périmètre de votre projet.</p></div><div className="flex flex-wrap gap-3"><Button asChild className="h-12 shrink-0 rounded-none bg-background px-6 font-bold text-foreground hover:bg-background/90"><Link to="/contacts">Contactez-nous <ArrowUpRight /></Link></Button><Button asChild variant="outline" className="h-12 shrink-0 rounded-none border-primary-foreground/60 bg-transparent px-6 font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href="tel:+2250100959595"><Phone className="size-4" />01 00 95 95 95</a></Button><Button asChild className="h-auto min-h-12 max-w-full shrink-0 whitespace-normal rounded-none bg-[#25d366] px-6 py-2 text-center font-bold text-white hover:bg-[#1ebe5a]"><a href="https://wa.me/2250100959595?text=Bonjour%2C%20je%20souhaite%20contacter%20le%20service%20commercial%20ENCACI." target="_blank" rel="noopener noreferrer">Contactez le service commercial <ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only">(WhatsApp, nouvel onglet)</span></a></Button></div></div></section>;
}

export function OfficeCard({ office }: { office: typeof offices[number] }) {
  return <div className="border-t-2 border-primary py-6"><p className="eyebrow">ENCACI {office.country}</p><h3 className="mt-3 font-display text-3xl font-bold">{office.city}</h3><div className="mt-5 space-y-4 text-sm text-muted-foreground"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${office.address} sur Google Maps`} className="flex gap-3 hover:text-construction"><MapPin className="mt-0.5 size-5 shrink-0 text-construction" /><span className="underline decoration-border underline-offset-4">{office.address}</span></a>{office.phones.map(p => <a key={p.href} href={`tel:${p.href}`} className="flex items-center gap-3 hover:text-construction"><Phone className="size-5 text-construction" />{p.label}</a>)}<a href="https://wa.me/2250100959595?text=Bonjour%2C%20je%20souhaite%20contacter%20le%20service%20commercial%20ENCACI." target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-construction"><MessageCircle className="size-5 text-construction" />WhatsApp · Contactez le service commercial</a>{'email' in office && office.email && <a href={`mailto:${office.email}`} className="flex items-center gap-3 hover:text-construction"><Mail className="size-5 text-construction" />{office.email}</a>}</div></div>;
}
