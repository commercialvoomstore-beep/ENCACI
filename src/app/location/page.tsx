import { Route } from '@/views/location';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);
