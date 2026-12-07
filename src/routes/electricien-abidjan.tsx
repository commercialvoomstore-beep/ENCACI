import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import electriciteImg from '@/assets/electricite-specialty.jpg';
import technicalImg from '@/assets/ecaci-technical.jpg';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/electricien-abidjan`;
const TITLE = 'Électricien à Abidjan | Installation et rénovation - ENCACI';
const DESCRIPTION = 'Électricien à Abidjan : installation neuve, rénovation, tableau, mise à la terre, éclairage et climatisation pour villas, immeubles et bureaux. Devis ENCACI.';

const interventions: [string, string][] = [
  ['Installation électrique neuve', 'Circuits, prises, éclairage et tableau de distribution pour une villa, un immeuble, des bureaux ou un commerce, selon les plans.'],
  ['Rénovation et remise en état', 'Reprise d’une installation ancienne : remplacement des câbles vieillissants, ajout de circuits, changement de tableau et de protections.'],
  ['Tableau électrique et protections', 'Disjoncteurs, différentiels et parafoudre dimensionnés selon la puissance et les usages du bâtiment.'],
  ['Mise à la terre', 'Réalisation et contrôle de la prise de terre pour protéger les personnes et les appareils.'],
  ['Circuits climatisation et gros appareils', 'Lignes dédiées pour climatiseurs, chauffe-eau, pompes et cuisines, avec la bonne section de câble.'],
  ['Éclairage intérieur et extérieur', 'Points lumineux, spots, éclairage de façade, de jardin et d’allées, avec commandes adaptées.'],
  ['Onduleur, groupe électrogène et solaire', 'Raccordement des sources de secours et des installations solaires, avec inverseur de source.'],
  ['Courant faible', 'Réseau informatique, TV, interphone, vidéosurveillance et alarme, avec cheminements séparés du courant fort.'],
];

const buildings: [string, string][] = [
  ['Villa et maison individuelle', 'Une installation pensée pour la climatisation, la cuisine équipée, l’éclairage extérieur et, si besoin, l’onduleur ou le solaire.'],
  ['Immeuble et résidence', 'Colonnes montantes, compteurs, parties communes, éclairage de secours et ascenseur : une installation à coordonner avec les autres corps d’état.'],
  ['Bureaux et commerces', 'Distribution par plateau ou par local, circuits informatiques, climatisation et éclairage adaptés à l’activité.'],
  ['Entrepôts et sites professionnels', 'Alimentation de machines, éclairage de grands volumes et protections adaptées à l’usage.'],
];

const steps: [string, string][] = [
  ['Visite et analyse du besoin', 'Nous examinons le bâtiment, les plans ou l’installation existante, et listons les équipements à alimenter.'],
  ['Étude et proposition', 'Nous définissons les circuits, la puissance, les protections et le matériel, puis nous vous présentons un devis détaillé.'],
  ['Pose des gaines, câbles et tableau', 'L’installation est réalisée en coordination avec la maçonnerie, la plomberie, la climatisation et les finitions.'],
  ['Essais et contrôles', 'Chaque circuit est testé avant la mise en service : continuité, protections, différentiels, mise à la terre.'],
  ['Remise et conseils', 'Nous vous expliquons le fonctionnement du tableau et les bons gestes d’utilisation et d’entretien.'],
];

const problems: [string, string][] = [
  ['Le disjoncteur saute régulièrement', 'Le plus souvent, un circuit est surchargé (climatiseurs, fer à repasser, bouilloire sur la même ligne) ou un appareil présente un défaut. Un contrôle des circuits permet de séparer les charges et de remplacer l’appareil ou la protection en cause.'],
  ['Les coupures et variations de tension abîment les appareils', 'Les à-coups du réseau détériorent réfrigérateurs, téléviseurs et climatiseurs. Un parafoudre, un stabilisateur ou un onduleur bien choisi limitent les dégâts.'],
  ['Une installation sans mise à la terre', 'Sans terre, un défaut d’isolement peut rendre la carcasse d’un appareil dangereuse. La création d’une prise de terre et d’un différentiel adapté est une priorité de sécurité.'],
  ['Des prises qui chauffent ou des câbles trop fins', 'Une section de câble insuffisante fait chauffer la ligne. Il faut alors reprendre le circuit avec une section adaptée à la puissance des appareils.'],
  ['Pas assez de prises', 'Les multiprises en cascade sont une cause fréquente de surchauffe. Ajouter des prises sur des circuits bien dimensionnés est plus sûr.'],
];

const faq: [string, string][] = [
  ['Quel est le rôle d’un électricien du bâtiment ?', 'Il conçoit, installe et contrôle les circuits électriques d’un bâtiment : câbles, prises, éclairage, tableau et protections, jusqu’à la mise en service.'],
  ['Pouvez-vous refaire l’électricité d’une maison existante ?', 'Oui. Nous relevons l’installation, identifions ce qui doit être repris, puis réalisons la rénovation partielle ou complète.'],
  ['Pourquoi mon installation électrique doit-elle avoir une terre ?', 'La mise à la terre évacue les courants de défaut et protège les personnes. Elle fonctionne avec un disjoncteur différentiel.'],
  ['Installez-vous des onduleurs et du solaire ?', 'Oui. Nous étudions les besoins, dimensionnons l’installation et raccordons onduleur, batteries ou panneaux au tableau.'],
  ['Comment obtenir un devis d’électricien à Abidjan ?', 'Appelez le 07 57 59 68 05 ou utilisez la page contact. Décrivez le type de bâtiment, sa surface et vos besoins, et joignez les plans ou des photos si vous en avez.'],
];

const zones = ['Cocody', 'Angré', 'Riviera', 'Marcory', 'Plateau', 'Yopougon', 'Bingerville', 'Koumassi', 'Abobo', 'Port-Bouët'];

export const Route = createFileRoute('/electricien-abidjan')({
  head: () => ({
    meta: [
      { title: TITLE }, { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE }, { property: 'og:description', content: DESCRIPTION },
      { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
      { property: 'og:image', content: `${SITE_URL}${electriciteImg}` }, { property: 'og:image:alt', content: 'Électricien ENCACI installant un tableau électrique dans un bâtiment à Abidjan' },
      { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: `${SITE_URL}${electriciteImg}` },
    ],
    links: [{ rel: 'canonical', href: PAGE_URL }],
    scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${PAGE_URL}#service`,
        name: 'Électricien à Abidjan', serviceType: 'Installation et rénovation électrique', url: PAGE_URL,
        description: DESCRIPTION,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
        areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
        image: { '@type': 'ImageObject', url: `${SITE_URL}${electriciteImg}`, caption: 'Électricien ENCACI installant un tableau électrique à Abidjan' },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Interventions d’électricien', itemListElement: interventions.map(([name]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) },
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
          { '@type': 'ListItem', position: 2, name: 'Électricien à Abidjan', item: PAGE_URL },
        ],
      }),
    }],
  }),
  component: ElectricienAbidjan,
});

function ElectricienAbidjan() {
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={electriciteImg} alt="Électricien ENCACI installant un tableau électrique dans un bâtiment à Abidjan" width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.23em] text-highlight">Électricité / ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">Électricien à Abidjan : installation, rénovation et sécurité électrique</h1>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">Des installations électriques fiables pour villas, immeubles, bureaux et commerces, à Abidjan et partout en Côte d’Ivoire.</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
        </div>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="section-title">Un électricien du bâtiment pour toutes vos installations</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Chez ENCACI, nos électriciens interviennent sur l’ensemble de l’installation électrique d’un bâtiment : de la pose des gaines au tableau de distribution, des prises à l’éclairage, de la climatisation aux sources de secours. Chaque installation est étudiée selon vos usages, réalisée en coordination avec les autres corps d’état et testée avant la mise en service.</p>
        <p className="mt-4 leading-8 text-muted-foreground">Que vous construisiez, rénoviez ou que vous souhaitiez sécuriser une installation existante, nous commençons par comprendre votre besoin avant de proposer une solution et un devis.</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Nos interventions d’électricien à Abidjan</h2>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-2">
          {interventions.map(([title, detail]) => <div key={title} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><h3 className="mt-4 font-display text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p></div>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Pour quels types de bâtiments ?</h2>
        <div className="mt-6 space-y-6">
          {buildings.map(([title, detail]) => <div key={title} className="border-l-2 border-primary pl-5"><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{detail}</p></div>)}
        </div>

        <figure className="mt-12 overflow-hidden"><img src={technicalImg} alt="Installateurs ENCACI posant des gaines électriques et des canalisations dans un bâtiment en construction à Abidjan" width={1600} height={800} loading="lazy" decoding="async" className="aspect-[16/8] w-full object-cover" /><figcaption className="mt-3 text-sm text-muted-foreground">Pose des gaines et des réseaux pendant le second œuvre, avant la fermeture des murs.</figcaption></figure>

        <h2 className="mt-12 font-display text-3xl font-bold">Comment se déroule une intervention ?</h2>
        <ol className="mt-6 space-y-6">
          {steps.map(([title, detail], i) => <li key={title} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{detail}</p></li>)}
        </ol>

        <h2 className="mt-12 font-display text-3xl font-bold">Les problèmes électriques fréquents à Abidjan</h2>
        <p className="mt-4 leading-8 text-muted-foreground">Chaleur, climatisation permanente, coupures et variations de tension : l’installation électrique d’un bâtiment à Abidjan est très sollicitée. Voici les situations que nous rencontrons le plus souvent.</p>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {problems.map(([title, detail]) => <section key={title} className="py-6"><h3 className="font-display text-lg font-bold">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{detail}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Zones d’intervention</h2>
        <p className="mt-4 leading-8 text-muted-foreground">Basés à Angré Star 14, nous intervenons dans tout le Grand Abidjan et partout en Côte d’Ivoire :</p>
        <ul className="mt-5 flex flex-wrap gap-3">{zones.map(zone => <li key={zone} className="border border-border bg-secondary px-4 py-2 text-sm font-semibold">{zone}</li>)}</ul>

        <h2 className="mt-12 font-display text-3xl font-bold">Électricien à Abidjan : vos questions fréquentes</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Prestations et métiers liés</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            { to: '/notre-specialite/$id', params: { id: 'electricite-du-batiment' }, label: 'Électricien du bâtiment : notre métier' },
            { to: '/notre-specialite/$id', params: { id: 'electricien-courant-faible' }, label: 'Électricien courant faible' },
            { to: '/notre-specialite/$id', params: { id: 'installateur-solaire' }, label: 'Installateur solaire' },
            { to: '/notre-specialite/$id', params: { id: 'frigoriste-climaticien' }, label: 'Frigoriste et climaticien' },
          ].map(l => <li key={l.label}><Link to={l.to} params={l.params} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{l.label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>)}
          <li><Link to="/services/$id/$itemId" params={{ id: 'second-oeuvre', itemId: 'electricite' }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">Électricité : prestation second œuvre<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>
          <li><Link to="/services/$id/$itemId" params={{ id: 'second-oeuvre', itemId: 'energie-solaire-et-secours' }} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">Énergie solaire, onduleurs et groupe électrogène<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>
        </ul>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin d’un électricien ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Visite et analyse du besoin', 'Devis détaillé', 'Installation testée avant mise en service', 'Intervention à Abidjan et en Côte d’Ivoire'].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>
    <ContactBand />
  </main>;
}
