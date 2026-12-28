import { Route } from '@/views/location-item';
import { rentalItems } from '@/lib/location-items';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);

export const generateStaticParams = () => rentalItems.map(i => ({ slug: i.familySlug, item: i.slug }));
