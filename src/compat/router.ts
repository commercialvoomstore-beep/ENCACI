import { cache } from 'react';
import { notFound as nextNotFound, permanentRedirect } from 'next/navigation';
import { buildPath } from './path';

export { Link } from './link';

export const notFound = (): never => nextNotFound();
export const redirect = (o: { to: string; params?: Record<string, string>; replace?: boolean }): never =>
  permanentRedirect(buildPath(o.to, o.params));

// Données du chargeur de la page en cours de rendu (une instance par requête).
const store = cache(() => ({ data: undefined as unknown }));
export const setLoaderData = (data: unknown) => { store().data = data; };

type Opts<L> = {
  loader?: (a: { params: any }) => L;
  head?: (a: { loaderData: Awaited<L> | undefined; params: any }) => any;
  component?: () => any;
  notFoundComponent?: unknown;
};

// Même forme que createFileRoute de TanStack : les vues déclarent loader / head / component.
export function createFileRoute(path: string) {
  return <L = undefined>(options: Opts<L>) => ({
    path,
    options: options as Opts<any>,
    useLoaderData: () => store().data as Awaited<L>,
  });
}
export type AnyRoute = { options: Opts<any> };
