import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactBand } from '@/components/site-shell';
import heroImg from '@/assets/location-echafaudage-banniere.jpg';
import scaffImg from '@/assets/location-echafaudage.jpg';

const SITE_URL = 'https://www.encaci.ci';
const PAGE_URL = `${SITE_URL}/location-echafaudage-abidjan`;
const TITLE = 'Location d’échafaudage à Abidjan | Côte d’Ivoire - ENCACI';
const DESCRIPTION = 'Location d’échafaudage à Abidjan et en Côte d’Ivoire : fixe, roulant, de façade ou tubulaire, avec montage, démontage et contrôle sécurité. Devis ENCACI.';
const IMG_ALT = 'Échafaudage tubulaire avec tours d’escalier et plateformes en bois montés contre la façade d’un bâtiment industriel';
const SCAFF_ALT = 'Échafaudage tubulaire avec tour d’escalier et plateformes montés le long d’un bâtiment industriel et d’un silo';

const types: [string, string, string][] = [
  ['Échafaudage de façade', 'Plateformes et garde-corps le long du mur, accès par escalier ou échelle intégrée.', 'Ravalement, peinture, enduit, étanchéité de façade, pose de bardage ou de menuiseries.'],
  ['Échafaudage tubulaire (multidirectionnel)', 'Structure modulaire en tubes et connecteurs, adaptable aux formes complexes du bâtiment.', 'Angles, balcons, retraits, volumes irréguliers et ouvrages de grande hauteur.'],
  ['Échafaudage roulant', 'Tour sur roulettes avec stabilisateurs, déplaçable sans démontage complet.', 'Travaux intérieurs en hauteur : plafonds, faux plafonds, peinture, électricité.'],
  ['Échafaudage fixe', 'Structure ancrée au bâtiment, pour une utilisation durable sur plusieurs semaines.', 'Gros œuvre, élévation des murs, travaux de longue durée.'],
  ['Étaiement et tours d’étaiement', 'Étais et tours qui soutiennent coffrages, planchers et poutres pendant le coulage.', 'Planchers béton, dalles, coffrages en hauteur et reprises en sous-œuvre.'],
  ['Plateformes et passerelles', 'Plateaux de travail modulables et accès sécurisés.', 'Toitures, charpentes métalliques, hangars et interventions ponctuelles.'],
];

const included: [string, string][] = [
  ['Étude du besoin', 'Hauteur, surface, accès, nature des travaux et charges prévues sont relevés avant de définir le type d’échafaudage.'],
  ['Livraison et montage', 'Le matériel est livré sur le chantier puis monté par des équipes formées, sur un sol préparé et stabilisé.'],
  ['Contrôle avant utilisation', 'Chaque échafaudage est vérifié (appuis, ancrages, plateformes, garde-corps) avant d’être remis aux compagnons.'],
  ['Démontage et reprise', 'À la fin des travaux, l’échafaudage est démonté dans l’ordre inverse du montage et le matériel est repris.'],
];

const safety: [string, string][] = [
  ['Un sol stable', 'Les pieds reposent sur des semelles ou des madriers répartissant la charge, sur un terrain compacté et drainé. Après une forte pluie, l’appui est revérifié.'],
  ['Des ancrages au bâtiment', 'Les ancrages limitent le déplacement de la structure sous l’effet du vent et des charges. Leur nombre et leur position suivent la notice du système.'],
  ['Garde-corps, plinthes et trappes', 'Chaque plateforme est équipée de garde-corps, de plinthes et d’accès sécurisés pour éviter les chutes de personnes et d’objets.'],
  ['Une charge maîtrisée', 'Les plateformes ne sont pas des zones de stockage : la charge admissible est respectée et le matériel lourd est acheminé autrement.'],
  ['Des équipements de protection', 'Casque, chaussures de sécurité et harnais si nécessaire sont portés par les équipes qui montent, démontent ou travaillent sur l’échafaudage.'],
];

const choices: [string, string][] = [
  ['La hauteur et la surface à couvrir', 'Elles déterminent le nombre de travées, de niveaux et le type de structure à prévoir.'],
  ['La nature des travaux', 'Un ravalement, un coulage de plancher ou un travail de plafond n’exigent ni la même structure ni les mêmes plateformes.'],
  ['L’accès au chantier', 'Largeur de rue, voisinage, terrain en pente ou sol meuble influencent la livraison et l’assise.'],
  ['La durée d’utilisation', 'Un usage de quelques jours se prête à un échafaudage roulant ; un chantier de plusieurs semaines justifie une structure fixe ancrée.'],
];

const faq: [string, string][] = [
  ['Que peut-on louer comme échafaudage à Abidjan ?', 'Échafaudages de façade, tubulaires, roulants, fixes, tours d’étaiement et plateformes. Le type est choisi selon la hauteur, les travaux et l’accès au chantier.'],
  ['Le montage et le démontage sont-ils compris ?', 'Nous pouvons assurer le montage, le contrôle avant utilisation et le démontage. Précisez-le dans votre demande de devis.'],
  ['Comment savoir quel échafaudage choisir ?', 'Indiquez la hauteur, la surface, la nature des travaux et l’adresse du chantier. Nous vous proposons la structure adaptée et sa mise en place.'],
  ['Louez-vous en dehors d’Abidjan ?', 'Oui, nous intervenons à Abidjan et dans le reste de la Côte d’Ivoire selon le chantier. Contactez-nous avec la localisation.'],
  ['Un échafaudage est-il obligatoire pour travailler en hauteur ?', 'Dès qu’il y a risque de chute, un moyen d’accès et de protection collective adapté est nécessaire. L’échafaudage, avec garde-corps, est la solution la plus courante.'],
  ['Comment demander un devis ?', 'Appelez le 07 57 59 68 05 ou utilisez la page contact, en indiquant la hauteur, la durée et l’adresse du chantier.'],
];

const zones = ['Cocody', 'Angré', 'Riviera', 'Marcory', 'Plateau', 'Yopougon', 'Bingerville', 'Koumassi', 'Abobo', 'Port-Bouët'];

export const Route = createFileRoute('/location-echafaudage-abidjan')({
  head: () => ({
    meta: [
      { title: TITLE }, { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE }, { property: 'og:description', content: DESCRIPTION },
      { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' },
      { property: 'og:image', content: `${SITE_URL}${scaffImg}` }, { property: 'og:image:alt', content: SCAFF_ALT },
      { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: `${SITE_URL}${scaffImg}` },
    ],
    links: [{ rel: 'canonical', href: PAGE_URL }],
    scripts: [{
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${PAGE_URL}#service`,
        name: 'Location d’échafaudage à Abidjan', serviceType: 'Location d’échafaudage', url: PAGE_URL, description: DESCRIPTION,
        provider: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, telephone: '+2250757596805', address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
        areaServed: [{ '@type': 'City', name: 'Abidjan' }, { '@type': 'Country', name: 'Côte d’Ivoire' }],
        image: { '@type': 'ImageObject', url: `${SITE_URL}${heroImg}`, caption: IMG_ALT },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Types d’échafaudages', itemListElement: types.map(([n, d, u]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Location d’${n.charAt(0).toLowerCase()}${n.slice(1)}`, description: `${d} ${u}` } })) },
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
          { '@type': 'ListItem', position: 2, name: 'Location d’échafaudage à Abidjan', item: PAGE_URL },
        ],
      }),
    }],
  }),
  component: LocationEchafaudage,
});

function LocationEchafaudage() {
  return <main>
    <section className="relative flex min-h-[440px] items-end overflow-hidden bg-ink text-inverse md:min-h-[520px]">
      <img src={heroImg} alt={IMG_ALT} width={1672} height={941} loading="eager" decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 w-full py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.23em] text-highlight">Location de matériel / ENCACI</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">Location d’échafaudage à Abidjan et en Côte d’Ivoire</h1>
        <p className="mt-5 max-w-2xl text-lg text-inverse/90">Échafaudages de façade, tubulaires, roulants et tours d’étaiement, avec montage, contrôle de sécurité et démontage pour vos chantiers.</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button asChild className="h-12 rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-inverse/60 bg-transparent font-bold uppercase text-inverse hover:bg-inverse/10 hover:text-inverse"><a href="tel:+2250757596805"><Phone className="size-4" />07 57 59 68 05</a></Button>
        </div>
      </div>
    </section>

    <section className="section-pad"><div className="site-container grid gap-12 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="section-title">Pourquoi louer un échafaudage à Abidjan ?</h2>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Un échafaudage permet de travailler en hauteur en sécurité : ravalement de façade, peinture, étanchéité, pose de menuiseries, coffrage de plancher ou travaux de toiture. Le louer évite d’acheter un matériel volumineux dont on n’a besoin que le temps du chantier.</p>
        <p className="mt-4 leading-8 text-muted-foreground">ENCACI vous propose la location d’échafaudages adaptés à votre ouvrage, à Abidjan et en Côte d’Ivoire, avec une équipe pour le montage, le contrôle avant utilisation et le démontage.</p>

        <h2 className="mt-12 font-display text-3xl font-bold">Les types d’échafaudages disponibles à la location</h2>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-2">
          {types.map(([n, d, u]) => <div key={n} className="bg-background p-6"><span className="block h-1 w-8 bg-primary" /><h3 className="mt-4 font-display text-lg font-bold">{n}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p><p className="mt-2 text-sm font-semibold leading-6 text-construction">Usage : {u}</p></div>)}
        </div>

        <figure className="mt-12"><img src={scaffImg} alt={SCAFF_ALT} width={768} height={1024} loading="lazy" decoding="async" className="mx-auto aspect-[3/4] w-full max-w-md object-cover" /><figcaption className="mt-3 text-center text-sm text-muted-foreground">Échafaudage tubulaire avec tour d’escalier et plateformes de travail.</figcaption></figure>

        <h2 className="mt-12 font-display text-3xl font-bold">Ce que comprend notre service de location</h2>
        <div className="mt-6 space-y-6">
          {included.map(([t, d]) => <div key={t} className="border-l-2 border-primary pl-5"><h3 className="font-display text-xl font-bold">{t}</h3><p className="mt-2 leading-7 text-muted-foreground">{d}</p></div>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Comment choisir son échafaudage ?</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {choices.map(([t, d]) => <section key={t} className="py-6"><h3 className="font-display text-lg font-bold">{t}</h3><p className="mt-3 leading-7 text-muted-foreground">{d}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Sécurité : les règles d’un échafaudage fiable</h2>
        <ol className="mt-6 space-y-6">
          {safety.map(([t, d], i) => <li key={t} className="border-l-2 border-primary pl-5"><span className="text-sm font-bold text-construction">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-bold">{t}</h3><p className="mt-2 leading-7 text-muted-foreground">{d}</p></li>)}
        </ol>

        <h2 className="mt-12 font-display text-3xl font-bold">Zones d’intervention</h2>
        <p className="mt-4 leading-8 text-muted-foreground">Basés à Angré Star 14, nous intervenons dans tout le Grand Abidjan et partout en Côte d’Ivoire :</p>
        <ul className="mt-5 flex flex-wrap gap-3">{zones.map(z => <li key={z} className="border border-border bg-secondary px-4 py-2 text-sm font-semibold">{z}</li>)}</ul>

        <h2 className="mt-12 font-display text-3xl font-bold">Location d’échafaudage à Abidjan : vos questions fréquentes</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faq.map(([q, a]) => <section key={q} className="py-6"><h3 className="font-display text-lg font-bold">{q}</h3><p className="mt-3 leading-7 text-muted-foreground">{a}</p></section>)}
        </div>

        <h2 className="mt-12 font-display text-3xl font-bold">Prestations et métiers liés</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            { to: '/notre-specialite/$id', params: { id: 'echafaudeur' }, label: 'Échafaudeur : montage et démontage' },
            { to: '/notre-specialite/$id', params: { id: 'ravaleur-facade' }, label: 'Ravaleur de façade' },
            { to: '/notre-specialite/$id', params: { id: 'peintre-en-batiment' }, label: 'Peintre en bâtiment' },
            { to: '/services/$id/$itemId', params: { id: 'services-complementaires', itemId: 'location-engins' }, label: 'Location d’engins' },
            { to: '/services/$id/$itemId', params: { id: 'gros-oeuvre', itemId: 'elevation-des-murs' }, label: 'Élévation des murs' },
            { to: '/services/$id/$itemId', params: { id: 'gros-oeuvre', itemId: 'charpente-et-couverture' }, label: 'Charpente et couverture' },
          ].map(l => <li key={l.label}><Link to={l.to} params={l.params} className="flex items-center justify-between gap-3 border border-border p-4 text-sm font-semibold hover:border-primary hover:bg-accent">{l.label}<ArrowUpRight className="size-4 shrink-0 text-construction" /></Link></li>)}
        </ul>
      </div>
      <aside className="h-fit bg-ink p-8 text-inverse lg:sticky lg:top-28">
        <h2 className="font-display text-2xl font-bold">Besoin d’un échafaudage ?</h2>
        <ul className="mt-6 space-y-4 text-sm text-inverse-muted">
          {['Conseil sur le type d’échafaudage', 'Montage, contrôle et démontage', 'Devis détaillé', 'Intervention à Abidjan et en Côte d’Ivoire'].map(t => <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-highlight" />{t}</li>)}
        </ul>
        <Button asChild className="mt-8 h-12 w-full rounded-none bg-primary font-bold uppercase text-primary-foreground hover:bg-primary/90"><Link to="/contacts">Demander un devis <ArrowUpRight /></Link></Button>
        <a href="tel:+2250757596805" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-inverse hover:underline"><Phone className="size-4" />07 57 59 68 05</a>
      </aside>
    </div></section>
    <ContactBand />
  </main>;
}
