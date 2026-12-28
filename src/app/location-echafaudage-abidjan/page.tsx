import { Route } from '@/views/echafaudage';
import { routeMetadata, routePage } from '@/compat/run';

export const generateMetadata = routeMetadata(Route);
export default routePage(Route);
