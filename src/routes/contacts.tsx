import { createFileRoute } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OfficeCard, PageIntro } from '@/components/site-shell';
import { offices } from '@/lib/site-data';
export const Route = createFileRoute('/contacts')({ head: () => ({ meta: [
  { title: 'Contacts — ECACI' }, { name: 'description', content: 'Contactez ECACI à Abidjan ou Dakar pour votre projet de construction, de la conception à l’aménagement.' },
  { property: 'og:title', content: 'Contacts — ECACI' }, { property: 'og:description', content: 'Parlons de votre projet de construction. Nos équipes vous accueillent à Abidjan et Dakar.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Contact });
function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get('objet') || 'Projet de construction'));
    const body = encodeURIComponent(`Nom : ${data.get('nom')}\nPrénoms : ${data.get('prenoms')}\nEmail : ${data.get('email')}\nTéléphone : ${data.get('telephone')}\n\n${data.get('message')}`);
    window.location.href = `mailto:contact@ecaci.com?subject=${subject}&body=${body}`;
    setSent(true);
  }
  const inputClass = 'mt-2 h-12 w-full border border-border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary';
  return <main><PageIntro eyebrow="Échangeons / ECACI" title="Parlons de votre projet." description="Décrivez-nous votre projet : nos équipes vous recontactent rapidement pour une étude personnalisée et un devis détaillé." /><section className="section-pad"><div className="site-container grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><div><p className="eyebrow">Nos bureaux</p><h2 className="mt-4 font-display text-3xl font-bold">À votre rencontre.</h2><div className="mt-9 space-y-6">{offices.map(o=><OfficeCard key={o.country} office={o} />)}</div><p className="mt-6 text-sm leading-7 text-muted-foreground">Lundi – Vendredi : 08H00 – 16H30<br />Samedi : 09H00 – 13H00</p></div><div className="bg-secondary p-7 md:p-10"><p className="eyebrow">Nous écrire</p><h2 className="mt-3 font-display text-3xl font-bold">Votre projet commence ici.</h2><p className="mt-3 text-sm text-muted-foreground">Complétez le formulaire pour préparer un message à notre équipe.</p><form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit}><label className="text-sm font-semibold">Nom *<input required name="nom" autoComplete="family-name" className={inputClass} /></label><label className="text-sm font-semibold">Prénoms *<input required name="prenoms" autoComplete="given-name" className={inputClass} /></label><label className="text-sm font-semibold">Email *<input type="email" required name="email" autoComplete="email" className={inputClass} /></label><label className="text-sm font-semibold">Téléphone<input type="tel" name="telephone" autoComplete="tel" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Objet *<input required name="objet" className={inputClass} /></label><label className="text-sm font-semibold sm:col-span-2">Message *<textarea required name="message" rows={6} className="mt-2 w-full border border-border bg-background p-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary" /></label><div className="sm:col-span-2"><Button type="submit" className="h-12 rounded-none px-7 font-bold uppercase tracking-wide">Préparer l’email <Send /></Button>{sent && <p role="status" className="mt-3 text-sm text-muted-foreground">Votre application de messagerie s’ouvre avec le message préparé. Pensez à l’envoyer pour nous contacter.</p>}</div></form></div></div></section></main>
}
