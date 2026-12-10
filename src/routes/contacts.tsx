import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OfficeCard, PageIntro } from '@/components/site-shell';
import { offices } from '@/lib/site-data';
import { CONTACT_EMAIL } from '@/lib/contact-links';
import { sendContactEmail } from '@/lib/contact.functions';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/contacts`;

export const Route = createFileRoute('/contacts')({ head: () => ({ meta: [
  { title: 'Devis construction à Abidjan | Contact ENCACI' }, { name: 'description', content: 'Demandez un devis à ENCACI : construction, rénovation et aménagement à Abidjan et en Côte d’Ivoire. Appelez le 07 57 59 68 05 ou écrivez-nous.' },
  { property: 'og:title', content: 'Devis construction à Abidjan | Contact ENCACI' }, { property: 'og:description', content: 'Demandez un devis à ENCACI : construction, rénovation et aménagement à Abidjan et en Côte d’Ivoire. Appelez le 07 57 59 68 05 ou écrivez-nous.' }, { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: PAGE_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ContactPage', '@id': `${PAGE_URL}#contact`,
    name: 'Contacts — ENCACI', url: PAGE_URL,
    mainEntity: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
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
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    if (field('message').length < 10) {
      setSent(false);
      setError('Décrivez votre projet en quelques mots (10 caractères minimum).');
      return;
    }
    setError('');
    setSent(false);
    setSending(true);
    try {
      await sendContactEmail({ data: {
        nom: field('nom'), prenoms: field('prenoms'), email: field('email'),
        telephone: field('telephone'), objet: field('objet'), message: field('message'),
      } });
      form.reset();
      setSent(true);
    } catch {
      setError(`L’envoi a échoué. Réessayez ou écrivez-nous à ${CONTACT_EMAIL}.`);
    } finally {
      setSending(false);
    }
  }
  const inputClass = 'mt-2 h-12 w-full border border-border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary';
  return <main><PageIntro eyebrow="Échangeons / ENCACI" title="Parlons de votre projet." description="Présentez-nous votre projet de construction ou d’aménagement à Abidjan ou partout en Côte d’Ivoire." /><section className="section-pad"><div className="site-container grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="eyebrow">Nous rencontrer</p><h2 className="mt-4 font-display text-3xl font-bold">À votre écoute.</h2><div className="mt-9 space-y-6">{offices.map(o=><OfficeCard key={o.country} office={o} />)}</div></div><div className="bg-secondary p-7 md:p-10"><p className="eyebrow">Votre demande</p><h2 className="mt-3 font-display text-3xl font-bold">Décrivez votre projet.</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">Contactez-nous en envoyant le formulaire</p><form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit}><label className="text-sm font-semibold">Nom *<input required name="nom" autoComplete="family-name" className={inputClass} /></label><label className="text-sm font-semibold">Prénoms *<input required name="prenoms" autoComplete="given-name" className={inputClass} /></label><label className="text-sm font-semibold">Email *<input required type="email" name="email" autoComplete="email" className={inputClass} /></label><label className="text-sm font-semibold">Téléphone *<input required type="tel" name="telephone" autoComplete="tel" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Objet *<input required name="objet" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Décrivez votre projet *<textarea required minLength={10} aria-required="true" aria-describedby="message-error" placeholder="Type de travaux, lieu, budget, délai souhaité…" name="message" rows={6} className="mt-2 w-full border border-border bg-background p-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" /></label><div className="sm:col-span-2"><Button type="submit" disabled={sending} className="h-12 rounded-none px-7 font-bold uppercase">{sending ? 'Envoi en cours…' : 'Envoyez un message'} <Send className="size-4" /></Button><p id="message-error" role="alert" className="mt-3 text-sm font-semibold text-destructive empty:hidden">{error}</p>{sent && <p role="status" className="mt-3 text-sm font-semibold text-muted-foreground">Merci, votre message a bien été envoyé au service commercial. Nous vous répondrons très vite.</p>}</div></form></div></div></section></main>
}
