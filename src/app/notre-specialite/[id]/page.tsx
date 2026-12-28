import { Route } from '@/views/specialty';
import { specialties } from '@/lib/site-data';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);

export const generateStaticParams = () => specialties.map(s => ({ id: s.id }));
