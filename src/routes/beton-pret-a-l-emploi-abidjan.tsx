import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import betonImg from '@/assets/beton-pret-a-l-emploi.jpg';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/beton-pret-a-l-emploi-abidjan`;
const TITLE = 'Béton Prêt à l’Emploi à Abidjan Livré sous 24h | ENCACI';
const DESCRIPTION = 'Béton prêt à l’emploi à Abidjan livré sur votre chantier : bon dosage pour dalle, fondation et poteaux, qualité contrôlée. Demandez votre devis gratuit !';
const IMG_ALT = 'Béton prêt à l’emploi coulé par la goulotte d’un camion malaxeur sur un chantier à Abidjan';

// Classes de résistance (NF EN 206) : résistance caractéristique à 28 jours, sur cylindre / sur cube.
const classes: { c: string; cyl: string; cube: string; usage: string }[] = [
  { c: 'C12/15', cyl: '12', cube: '15', usage: 'Béton de propreté sous fondations et dallages, remplissages, calages. Béton non armé de faible sollicitation.' },
  { c: 'C16/20', cyl: '16', cube: '20', usage: 'Semelles et massifs peu chargés, chape de forme, bordures, petits ouvrages non armés ou faiblement armés.' },
  { c: 'C20/25', cyl: '20', cube: '25', usage: 'Dallages, trottoirs, soubassements, murets et dalles de petits bâtiments à faible charge.' },
  { c: 'C25/30', cyl: '25', cube: '30', usage: 'Classe courante du béton armé : fondations, poteaux, poutres, planchers et escaliers de villas et d’immeubles.' },
  { c: 'C30/35', cyl: '30', cube: '35', usage: 'Ouvrages plus sollicités : structures d’immeubles, planchers très chargés, ouvrages exposés à l’humidité ou à l’eau.' },
  { c: 'C35/45', cyl: '35', cube: '45', usage: 'Poteaux fortement chargés, éléments préfabriqués, ouvrages d’art et structures exigeantes.' },
  { c: 'C40/50', cyl: '40', cube: '50', usage: 'Hautes performances : éléments précontraints, grandes portées, ouvrages très sollicités, sur prescription du bureau d’études.' },
];

const advantages: [string, string][] = [
  ['Une qualité régulière', 'Le béton est dosé et malaxé en centrale : les proportions de ciment, de granulats et d’eau sont constantes d’une livraison à l’autre.'],
  ['Une classe de résistance garantie', 'La classe demandée (par exemple C25/30) est précisée à la commande et correspond à la résistance attendue à 28 jours.'],
  ['Un gain de temps sur le chantier', 'Plus de stockage de sable, de gravier et de ciment, ni de fabrication à la bétonnière : le béton arrive prêt à être coulé.'],
  ['Moins de place et moins de déchets', 'Sur un terrain étroit ou en ville, la livraison directe évite d’encombrer le site avec des tas de matériaux.'],
  ['Adapté aux grands volumes', 'Dalles, fondations et planchers peuvent être coulés en continu, ce qui limite les reprises de bétonnage.'],
];

const choices: [string, string][] = [
  ['La classe de résistance', 'Elle est fixée par le bureau d’études ou l’ingénieur de structure d’après les charges et l’ouvrage. Nous ne la choisissons jamais « au jugé » : une classe trop faible compromet la sécurité, une classe trop élevée augmente le coût sans nécessité.'],
  ['La consistance (ouvrabilité)', 'Plus le béton est fluide, plus il se coule et se vibre facilement dans un ferraillage dense. La consistance se choisit selon l’ouvrage et le mode de mise en place (goulotte, benne ou pompe).'],
  ['Le mode de livraison', 'Selon l’accès au chantier et la hauteur à atteindre, le béton est déversé directement, repris à la benne ou envoyé à la pompe.'],
  ['L’exposition de l’ouvrage', 'Un ouvrage enterré, en contact avec l’eau ou exposé à la chaleur et à l’humidité demande parfois une formulation adaptée, à valider avec le bureau d’études.'],
];

const steps: [string, string][] = [
  ['Analyse du besoin', 'Nous identifions l’ouvrage à couler (fondations, dalle, poteaux, plancher) et la classe de béton prescrite par les plans.'],
  ['Préparation du chantier', 'Coffrages, ferraillage, béton de propreté et accès sont contrôlés avant l’arrivée du béton.'],
  ['Commande et livraison', 'La classe, la consistance et la quantité sont précisées à la commande ; la livraison est coordonnée avec l’avancement du chantier.'],
  ['Mise en œuvre', 'Le béton est coulé, vibré pour chasser l’air et réglé à la règle. Les équipes veillent à la continuité du coulage.'],
  ['Cure du béton', 'Le béton est protégé de la dessiccation (arrosage, protection) pendant les premiers jours, ce qui est essentiel sous le climat d’Abidjan.'],
];

const faq: [string, string][] = [
  ['Que signifie C25/30 ?', 'La lettre C désigne le béton (concrete). Le premier nombre (25) est la résistance caractéristique en compression à 28 jours, mesurée sur cylindre, en N/mm² (ou MPa). Le second (30) est la même résistance mesurée sur cube.'],
  ['Quelle classe de béton choisir pour une villa ?', 'Pour le béton armé courant (fondations, poteaux, poutres, planchers), la classe C25/30 est la plus utilisée. La classe exacte est fixée par l’étude de structure de votre projet.'],
  ['Quelle classe pour le béton de propreté ?', 'On utilise généralement un béton peu résistant de type C12/15. Il sert de base propre et plane sous les fondations et ne reprend pas de charges de structure.'],
  ['Que signifie N/mm² ?', 'C’est l’unité de la résistance du béton : des newtons par millimètre carré, équivalents aux mégapascals (MPa). 25 N/mm² correspondent à 25 MPa.'],
  ['Quelle est la différence entre béton prêt à l’emploi et béton fait sur place ?', 'Le béton prêt à l’emploi est fabriqué en centrale avec des dosages contrôlés, puis livré par camion malaxeur. Le béton fait sur place dépend du dosage et du malaxage réalisés au chantier, donc de plus de variations.'],
  ['Comment commander du béton prêt à l’emploi à Abidjan ?', 'Appelez le 07 57 59 68 05 ou utilisez la page contact. Indiquez l’ouvrage à couler, la classe de béton prescrite, la quantité estimée et l’adresse du chantier.'],
];

const zones = ['Cocody', 'Angré', 'Riviera', 'Marcory', 'Plateau', 'Yopougon', 'Bingerville', 'Koumassi', 'Abobo', 'Port-Bouët'];

export const Route = createFileRoute('/beton-pret-a-l-emploi-abidjan')({
  head: () => ({
    meta: [
      { title: TITLE }, { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE }, { property: 'og:description', content: DESCRIPTION },
      { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
      { property: 'og:image', content: `${SITE_URL}${betonImg}` }, { property: 'og:image:alt', content: IMG_ALT },
      { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: `${SITE_URL}${betonImg}` },
    ],
    links: [{ rel: 'canonical', href: PAGE_URL }],
    scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${PAGE_URL}#service`,
        name: 'Béton prêt à l’emploi à Abidjan', serviceType: 'Béton prêt à l’emploi', url: PAGE_URL,
        description: DESCRIPTION,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
        areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
        image: { '@type': 'ImageObject', url: `${SITE_URL}${betonImg}`, caption: IMG_ALT },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Classes de béton prêt à l’emploi', itemListElement: classes.map(k => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: `Béton prêt à l’emploi ${k.c}`, description: `Résistance caractéristique ${k.cyl} N/mm² sur cylindre, ${k.cube} N/mm² sur cube. ${k.usage}` } })) },
      }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
    }, {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Béton prêt à l’emploi à Abidjan', item: PAGE_URL },
        ],
      }),
    }],
  }),
  component: BetonPretAEmploi,
});

function BetonPretAEmploi() {
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={betonImg} alt={IMG_ALT} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.23em] text-highlight">Gros œuvre / ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">Béton prêt à l’emploi à Abidjan : classes de C12/15 à C40/50</h1>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">Fondations, dalles, poteaux et planchers : choisissez la bonne classe de béton, de la résistance en N/mm² à la mise en œuvre sur votre chantier.</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
        </div>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="section-title">Qu’est-ce que le béton prêt à l’emploi ?</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Le béton prêt à l’emploi (BPE) est un béton fabriqué en centrale, avec des dosages contrôlés de ciment, de granulats et d’eau, puis livré sur le chantier par camion malaxeur. Il est coulé directement dans les coffrages, ce qui garantit une qualité régulière et simplifie l’organisation du chantier.</p>
        <p className="mt-4 leading-8 text-muted-foreground">À Abidjan, il convient aussi bien à une villa qu’à un immeuble, une dalle de parking ou un ouvrage de VRD. Chaque béton est défini par sa classe de résistance, notée par exemple C25/30.</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Les classes de béton prêt à l’emploi à Abidjan</h2>
        <p className="mt-4 leading-8 text-muted-foreground">La classe indique la résistance caractéristique en compression à 28 jours, exprimée en N/mm² (équivalent à des MPa) : la première valeur est mesurée sur cylindre, la seconde sur cube.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">Classes de béton prêt à l’emploi, résistances en N/mm² et usages courants</caption>
            <thead><tr className="bg-ink text-inverse">
              <th scope="col" className="p-4 font-display font-bold">Classe</th>
              <th scope="col" className="p-4 font-display font-bold">Cylindre (N/mm²)</th>
              <th scope="col" className="p-4 font-display font-bold">Cube (N/mm²)</th>
              <th scope="col" className="p-4 font-display font-bold">Usages courants</th>
            </tr></thead>
            <tbody className="divide-y divide-border border-b border-border">
              {classes.map(k => <tr key={k.c}>
                <th scope="row" className="whitespace-nowrap p-4 font-display text-base font-bold">{k.c}</th>
                <td className="p-4">{k.cyl} N/mm²</td>
                <td className="p-4">{k.cube} N/mm²</td>
                <td className="p-4 leading-6 text-muted-foreground">{k.usage}</td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Les usages sont donnés à titre indicatif. La classe de béton d’un ouvrage est toujours fixée par l’étude de structure du projet.</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Détail de chaque classe de béton</h2>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-2">
          {classes.map(k => <div key={k.c} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><h3 className="mt-4 font-display text-lg font-bold">Béton {k.c} à Abidjan</h3><p className="mt-1 text-sm font-semibold text-construction">{k.cyl} N/mm² sur cylindre · {k.cube} N/mm² sur cube</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{k.usage}</p></div>)}
        </div>

        <figure className="mt-12 overflow-hidden"><img src={betonImg} alt={IMG_ALT} width={1600} height={900} loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" /><figcaption className="mt-3 text-sm text-muted-foreground">Coulage du béton prêt à l’emploi par goulotte depuis un camion malaxeur.</figcaption></figure>

        <h2 className="mt-12 font-display text-3xl font-bold">Pourquoi choisir le béton prêt à l’emploi ?</h2>
        <div className="mt-6 space-y-6">
          {advantages.map(([title, detail]) => <div key={title} className="border-l-2 border-primary pl-5"><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{detail}</p></div>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Comment choisir son béton prêt à l’emploi ?</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {choices.map(([title, detail]) => <section key={title} className="py-6"><h3 className="font-display text-lg font-bold">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{detail}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Comment se déroule un coulage de béton ?</h2>
        <ol className="mt-6 space-y-6">
          {steps.map(([title, detail], i) => <li key={title} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{detail}</p></li>)}
        </ol>

        <h2 className="mt-12 font-display text-3xl font-bold">Zones d’intervention</h2>
        <p className="mt-4 leading-8 text-muted-foreground">Basés à Angré Star 14, nous intervenons dans tout le Grand Abidjan et partout en Côte d’Ivoire :</p>
        <ul className="mt-5 flex flex-wrap gap-3">{zones.map(zone => <li key={zone} className="border border-border bg-secondary px-4 py-2 text-sm font-semibold">{zone}</li>)}</ul>

        <h2 className="mt-12 font-display text-3xl font-bold">Béton prêt à l’emploi à Abidjan : vos questions fréquentes</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Prestations et métiers liés</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            { to: '/notre-specialite/$id', params: { id: 'betonnier' }, label: 'Bétonnier : coulage, vibrage et cure' },
            { to: '/notre-specialite/$id', params: { id: 'ferraillage' }, label: 'Ferrailleur : armatures du béton armé' },
            { to: '/notre-specialite/$id', params: { id: 'coffreur-boiseur' }, label: 'Coffreur-boiseur : coffrage béton' },
            { to: '/services/$id/$itemId', params: { id: 'gros-oeuvre', itemId: 'fondations' }, label: 'Fondations' },
            { to: '/services/$id/$itemId', params: { id: 'gros-oeuvre', itemId: 'ossature-beton-arme' }, label: 'Poteaux, poutres et chaînages' },
            { to: '/services/$id/$itemId', params: { id: 'gros-oeuvre', itemId: 'planchers-et-escaliers' }, label: 'Planchers et escaliers béton' },
          ].map(l => <li key={l.label}><Link to={l.to} params={l.params} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{l.label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>)}
        </ul>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin de béton ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Aide au choix de la classe de béton', 'Devis détaillé', 'Coulage coordonné avec votre chantier', 'Intervention à Abidjan et en Côte d’Ivoire'].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>
    <ContactBand />
  </main>;
}
