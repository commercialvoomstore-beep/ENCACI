import { createFileRoute } from '@tanstack/react-router';
import { ContactBand, PageIntro } from '@/components/site-shell';
import { services } from '@/lib/site-data';
import aboutImage from '@/assets/a-propos-encaci.jpg';

const interventionAreas = [
  { title: 'Études préalables & Architecture', question: 'Comment concevoir un ouvrage adapté au terrain, au climat local et au budget ?' },
  { title: 'Construction & Gros œuvre', question: 'Comment bâtir une structure cohérente, solide et conforme aux normes de sécurité ?' },
  { title: 'Installations techniques', question: 'Comment intégrer les systèmes électriques, la plomberie et les fluides de manière durable ?' },
  { title: 'Aménagement intérieur & extérieur', question: 'Comment optimiser les volumes pour créer des lieux fonctionnels, esthétiques et agréables à vivre ?' },
];

const reasons = [
  { title: 'Expertise clé en main', text: 'De l’étude de sol à la remise des clés, nous gérons l’intégralité de vos travaux de construction et d’aménagement.' },
  { title: 'Interlocuteur unique', text: 'Vous évitez la multiplication des sous-traitants. Nous assurons une coordination fluide pour un respect strict des délais.' },
  { title: 'Ancrage local, standards internationaux', text: 'Implantés à Abidjan Angré, nous connaissons parfaitement les réalités du terrain ivoirien tout en appliquant des méthodes de construction modernes et durables.' },
];

const experience = [
  { title: 'Gros œuvre et structure', text: 'Fondations, ferraillage, maçonnerie et charpente : nos équipes maîtrisent les étapes qui conditionnent la solidité de l’ouvrage.' },
  { title: 'Second œuvre et finitions', text: 'Électricité, plomberie, menuiserie, carrelage, plâtrerie et peinture sont réalisés par des corps de métier spécialisés.' },
  { title: 'Coordination de chantier', text: 'Planification des interventions, suivi des délais et contrôles à chaque phase, de l’implantation à la réception.' },
  { title: 'Projets résidentiels et professionnels', text: 'Villas, immeubles, bureaux et locaux commerciaux, à Abidjan comme dans le reste de la Côte d’Ivoire.' },
];

function ExperienceSection() {
  return <section className="section-pad bg-ink text-inverse" aria-labelledby="experience-title"><div className="site-container grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-highlight">Notre expérience</p><h2 id="experience-title" className="section-title mt-4 text-balance">+15 ans d’expérience en construction.</h2><p className="mt-6 leading-8 text-inverse-muted">Chaque chantier mené par ENCACI enrichit le savoir-faire de nos équipes. Cette expérience accumulée sur le terrain ivoirien nous permet d’anticiper les contraintes, de choisir les bonnes techniques et de livrer des ouvrages durables.</p></div><div className="grid gap-px bg-inverse/15 sm:grid-cols-2">{experience.map(item => <div key={item.title} className="bg-ink p-6 md:p-8"><span className="block h-1 w-10 bg-primary" /><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-inverse-muted">{item.text}</p></div>)}</div></div></section>;
}

const SITE_URL = 'https://build-buddy-pro-12.lovable.app';
const PAGE_URL = `${SITE_URL}/qui-sommes-nous`;

export const Route = createFileRoute('/qui-sommes-nous')({ head: () => ({ meta: [
  { title: 'Qui sommes-nous ? — ENCACI, Entreprise de Construction et d’Aménagement en Côte d’Ivoire' }, { name: 'description', content: 'ENCACI, entreprise de construction et d’aménagement basée à Angré Star 14, Abidjan, accompagne vos projets de construction, rénovation et aménagement partout en Côte d’Ivoire.' },
  { property: 'og:title', content: 'Qui sommes-nous ? — ENCACI, Entreprise de Construction et d’Aménagement en Côte d’Ivoire' }, { property: 'og:description', content: 'De la conception aux finitions, ENCACI intervient à Abidjan et partout en Côte d’Ivoire.' }, { property: 'og:url', content: PAGE_URL }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: 'fr_CI' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [{ rel: 'canonical', href: PAGE_URL }], scripts: [{
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${PAGE_URL}#about`,
    name: 'Qui sommes-nous ? — ENCACI', url: PAGE_URL,
    mainEntity: { '@type': 'GeneralContractor', name: 'ENCACI', url: `${SITE_URL}/`, address: { '@type': 'PostalAddress', streetAddress: 'Angré Star 14', addressLocality: 'Abidjan', addressCountry: 'CI' } },
  }),
}, {
  type: 'application/ld+json',
  children: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Qui sommes-nous', item: PAGE_URL },
    ],
  }),
}] }), component: About });
function About() { return <main><PageIntro eyebrow="L’entreprise / ENCACI" title="Entreprise de Construction et d’Aménagement en Côte d’Ivoire." description="Depuis Abidjan, ENCACI accompagne vos projets de construction et d’aménagement partout en Côte d’Ivoire." /><section className="section-pad"><div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20"><img src={aboutImage} alt="Réalisation ENCACI : construction et aménagement à Abidjan" width={736} height={1068} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover lg:max-h-[640px]" /><div><p className="eyebrow">À propos d’ENCACI</p><h2 className="section-title mt-4 text-balance">Un projet de construction pensé dans son ensemble.</h2><p className="mt-6 leading-8 text-muted-foreground"><strong className="font-semibold text-foreground">ENCACI</strong> (Entreprise de Construction et d’Aménagement en Côte d’Ivoire) est une entreprise générale du bâtiment et de design d’espace. Notre siège social est basé à Abidjan, précisément à Angré Star 14, et nos équipes se déplacent pour des chantiers partout en Côte d’Ivoire.</p><p className="mt-5 leading-8 text-muted-foreground">Notre philosophie repose sur une approche globale : nous abordons chaque étape, du premier plan de l’ingénieur jusqu’à la touche finale du décorateur, comme les parties d’un même projet interconnecté.</p></div></div></section><ExperienceSection /><section className="section-pad bg-secondary"><div className="site-container"><p className="eyebrow">Notre approche</p><h2 className="section-title mt-4">Six domaines complémentaires.</h2><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map(service => <div className="border-t-2 border-primary pt-6" key={service.id}><span className="font-display text-4xl font-bold text-construction">{service.number}</span><h3 className="mt-5 text-lg font-bold">{service.title}</h3></div>)}</div></div></section><section className="section-pad"><div className="site-container grid gap-10 lg:grid-cols-2 lg:gap-20"><div><p className="eyebrow">Notre champ d’intervention</p><h2 className="section-title mt-4 text-balance">Notre champ d’intervention en Côte d’Ivoire.</h2><p className="mt-6 leading-8 text-muted-foreground">Pour garantir la cohérence et la qualité supérieure de nos ouvrages, nous maîtrisons l’ensemble de la chaîne de valeur du bâtiment. Chaque phase technique est pensée pour répondre à un défi concret.</p></div><ul className="grid gap-6 sm:grid-cols-2">{interventionAreas.map(area => <li className="border-t-2 border-primary pt-5" key={area.title}><h3 className="text-lg font-bold">{area.title}</h3><p className="mt-2 leading-7 text-muted-foreground">{area.question}</p></li>)}</ul></div></section><section className="section-pad bg-secondary"><div className="site-container"><p className="eyebrow">Nos engagements</p><h2 className="section-title mt-4 text-balance">Pourquoi confier votre projet à ENCACI ?</h2><ul className="mt-10 grid gap-8 md:grid-cols-3">{reasons.map(reason => <li className="border-t-2 border-primary pt-6" key={reason.title}><h3 className="text-lg font-bold">{reason.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{reason.text}</p></li>)}</ul><p className="mt-12 max-w-3xl text-lg leading-8 text-foreground text-pretty">Que vous soyez un particulier souhaitant bâtir sa villa ou un professionnel cherchant à aménager des bureaux fonctionnels, ENCACI redéfinit l’espace pour concrétiser vos ambitions.</p></div></section><ContactBand /></main> }
