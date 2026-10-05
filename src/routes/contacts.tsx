import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OfficeCard, PageIntro } from '@/components/site-shell';
import { offices } from '@/lib/site-data';

const SITE_URL = 'https://build-buddy-pro-12.lovable.app';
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
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = encodeURIComponent(`Bonjour ENCACI, je souhaite échanger sur mon projet.\n\nObjet : ${data.get('objet')}\nNom : ${data.get('nom')} ${data.get('prenoms')}\nEmail : ${data.get('email')}\nTéléphone : ${data.get('telephone') || 'Non renseigné'}\n\n${data.get('message')}`);
    window.open(`https://wa.me/2250100959595?text=${body}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  }
  const inputClass = 'mt-2 h-12 w-full border border-border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary';
  return <main><PageIntro eyebrow="Échangeons / ENCACI" title="Parlons de votre projet." description="Présentez-nous votre projet de construction ou d’aménagement à Abidjan ou partout en Côte d’Ivoire. Appelez-nous ou préparez un message WhatsApp pour démarrer l’échange." /><section className="section-pad"><div className="site-container grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="eyebrow">Nous rencontrer</p><h2 className="mt-4 font-display text-3xl font-bold">À votre écoute.</h2><div className="mt-9 space-y-6">{offices.map(o=><OfficeCard key={o.country} office={o} />)}</div></div><div className="bg-secondary p-7 md:p-10"><p className="eyebrow">Votre demande</p><h2 className="mt-3 font-display text-3xl font-bold">Décrivez votre projet.</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">Renseignez les éléments utiles pour préparer votre message WhatsApp. Vous pourrez le relire avant de l’envoyer.</p><form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit}><label className="text-sm font-semibold">Nom *<input required name="nom" autoComplete="family-name" className={inputClass} /></label><label className="text-sm font-semibold">Prénoms *<input required name="prenoms" autoComplete="given-name" className={inputClass} /></label><label className="text-sm font-semibold">Email<input type="email" name="email" autoComplete="email" className={inputClass} /></label><label className="text-sm font-semibold">Téléphone<input type="tel" name="telephone" autoComplete="tel" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Objet *<input required name="objet" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Message *<textarea required name="message" rows={6} className="mt-2 w-full border border-border bg-background p-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" /></label><div className="sm:col-span-2"><Button type="submit" className="h-12 rounded-none px-7 font-bold uppercase">Ouvrir WhatsApp <Send className="size-4" /></Button>{sent && <p role="status" className="mt-3 text-sm text-muted-foreground">Le message est prêt dans WhatsApp. Confirmez son envoi pour contacter ENCACI.</p>}</div></form></div></div></section></main>
}
