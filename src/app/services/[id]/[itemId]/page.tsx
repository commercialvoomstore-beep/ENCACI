import { Route } from '@/views/service-item';
import { services } from '@/lib/site-data';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);

export const generateStaticParams = () => services.flatMap(s => s.items.map(i => ({ id: s.id, itemId: i.id })));
