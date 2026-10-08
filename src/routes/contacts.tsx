import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OfficeCard, PageIntro } from '@/components/site-shell';
import { offices } from '@/lib/site-data';
import { mailtoUrl, whatsappUrl } from '@/lib/contact-links';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/contacts`;

export const Route = createFileRoute('/contacts')({ head: () => ({ meta: [
  { title: 'Contacts — ENCACI, Entreprise de Construction à Abidjan, Côte d’Ivoire' }, { name: 'description', content: 'Contactez ENCACI pour votre projet de construction, rénovation ou aménagement à Abidjan et partout en Côte d’Ivoire. Devis au 01 00 95 95 95.' },
  { property: 'og:title', content: 'Contacts — ENCACI' }, { property: 'og:description', content: 'Parlons de votre projet à Abidjan ou partout en Côte d’Ivoire. Retrouvez ENCACI à Angré Star 14.' }, { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: PAGE_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ContactPage', '@id': `${PAGE_URL}#contact`,
    name: 'Contacts — ENCACI', url: PAGE_URL,
    mainEntity: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250100959595', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
  }),
}, {
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Contacts', item: PAGE_URL },
    ],
  }),
}] }), component: Contact });
function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [links, setLinks] = useState<{ whatsapp: string; mail: string } | null>(null);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (String(data.get('message') ?? '').trim().length < 10) {
      setSent(false);
      setError('Décrivez votre projet en quelques mots (10 caractères minimum).');
      return;
    }
    setError('');
    const message = `Bonjour, service commercial ENCACI, je souhaite échanger sur mon projet.\n\nObjet : ${data.get('objet')}\nNom : ${data.get('nom')} ${data.get('prenoms')}\nEmail : ${data.get('email') || 'Non renseigné'}\nTéléphone : ${data.get('telephone') || 'Non renseigné'}\n\n${data.get('message')}`;
    const whatsapp = whatsappUrl(message);
    const mail = mailtoUrl(`Demande de contact ENCACI : ${data.get('objet')}`, message);
    setLinks({ whatsapp, mail });
    window.open(whatsapp, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => { window.location.href = mail; }, 600);
    setSent(true);
  }
  const inputClass = 'mt-2 h-12 w-full border border-border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary';
  return <main><PageIntro eyebrow="Échangeons / ENCACI" title="Parlons de votre projet." description="Présentez-nous votre projet de construction ou d’aménagement à Abidjan ou partout en Côte d’Ivoire. Appelez-nous ou préparez un message WhatsApp pour démarrer l’échange." /><section className="section-pad"><div className="site-container grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="eyebrow">Nous rencontrer</p><h2 className="mt-4 font-display text-3xl font-bold">À votre écoute.</h2><div className="mt-9 space-y-6">{offices.map(o=><OfficeCard key={o.country} office={o} />)}</div></div><div className="bg-secondary p-7 md:p-10"><p className="eyebrow">Votre demande</p><h2 className="mt-3 font-display text-3xl font-bold">Décrivez votre projet.</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">Renseignez les éléments utiles : votre message est préparé simultanément dans WhatsApp et par email pour le service commercial. Vous pourrez le relire avant de l’envoyer.</p><form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit}><label className="text-sm font-semibold">Nom *<input required name="nom" autoComplete="family-name" className={inputClass} /></label><label className="text-sm font-semibold">Prénoms *<input required name="prenoms" autoComplete="given-name" className={inputClass} /></label><label className="text-sm font-semibold">Email<input type="email" name="email" autoComplete="email" className={inputClass} /></label><label className="text-sm font-semibold">Téléphone<input type="tel" name="telephone" autoComplete="tel" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Objet *<input required name="objet" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Décrivez votre projet *<textarea required minLength={10} aria-required="true" aria-describedby="message-error" placeholder="Type de travaux, lieu, budget, délai souhaité…" name="message" rows={6} className="mt-2 w-full border border-border bg-background p-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" /></label><div className="sm:col-span-2"><Button type="submit" className="h-12 rounded-none px-7 font-bold uppercase">Envoyez un message <Send className="size-4" /></Button><p id="message-error" role="alert" className="mt-3 text-sm font-semibold text-destructive empty:hidden">{error}</p>{sent && links && <div role="status" className="mt-3 text-sm text-muted-foreground"><p>Votre message est prêt dans WhatsApp et dans votre messagerie (contact@encaci.ci). Confirmez l’envoi dans les deux pour joindre le service commercial.</p><p className="mt-2">Rien ne s’est ouvert ? <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Ouvrir WhatsApp</a> ou <a href={links.mail} className="font-semibold text-primary underline underline-offset-4">ouvrir l’email</a>.</p></div>}</div></form></div></div></section></main>
}
