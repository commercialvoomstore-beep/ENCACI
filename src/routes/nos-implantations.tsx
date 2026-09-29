import { createFileRoute } from '@tanstack/react-router';
import { ContactBand, OfficeCard, PageIntro } from '@/components/site-shell';
import { images, offices } from '@/lib/site-data';
export const Route = createFileRoute('/nos-implantations')({ head: () => ({ meta: [
  { title: 'Nos implantations — ECACI' }, { name: 'description', content: 'Retrouvez ECACI à Abidjan en Côte d’Ivoire et à Dakar au Sénégal : adresses, téléphones et coordonnées.' },
  { property: 'og:title', content: 'Nos implantations — ECACI' }, { property: 'og:description', content: 'ECACI vous accompagne depuis Abidjan et Dakar.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: Locations });
function Locations() { return <main><PageIntro eyebrow="Présence / ECACI" title="Proches de vos projets, ici et ailleurs." description="Deux implantations pour accompagner vos ambitions de construction en Afrique de l’Ouest." /><section className="section-pad"><div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20"><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">{offices.map(o=><OfficeCard key={o.country} office={o} />)}</div><img src={images.map} alt="Implantations ECACI en Côte d’Ivoire et au Sénégal" className="w-full object-contain" /></div></section><ContactBand /></main> }
