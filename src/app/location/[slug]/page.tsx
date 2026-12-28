import { Route } from '@/views/location-family';
import { rentalPages } from '@/lib/location-pages';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);

export const generateStaticParams = () => rentalPages.map(p => ({ slug: p.slug }));
