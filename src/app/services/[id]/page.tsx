import { Route } from '@/views/service-domain';
import { services } from '@/lib/site-data';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);

export const generateStaticParams = () => services.map(s => ({ id: s.id }));
