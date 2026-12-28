import type { Metadata } from 'next';
import { setLoaderData, type AnyRoute } from './router';

type Head = {
  meta?: Record<string, string>[];
  links?: Record<string, string>[];
  scripts?: { type?: string; children?: string }[];
};

export function headToMetadata(head: Head): Metadata {
  const m: Record<string, any> = {};
  const og: Record<string, string> = {};
  const tw: Record<string, string> = {};
  for (const e of head.meta ?? []) {
    if (e['title']) m['title'] = e['title'];
    else if (e['name'] === 'description') m['description'] = e['content'];
    else if (e['name'] === 'robots') m['robots'] = e['content'];
    else if (e['name']?.startsWith('twitter:')) tw[e['name'].slice(8)] = e['content']!;
    else if (e['property']?.startsWith('og:')) og[e['property'].slice(3)] = e['content']!;
  }
  m['openGraph'] = {
    ...(og['title'] ? { title: og['title'] } : {}),
    ...(og['description'] ? { description: og['description'] } : {}),
    ...(og['url'] ? { url: og['url'] } : {}),
    type: og['type'] ?? 'website',
    ...(og['locale'] ? { locale: og['locale'] } : {}),
    ...(og['image'] ? { images: [{ url: og['image'], ...(og['image:alt'] ? { alt: og['image:alt'] } : {}) }] } : {}),
  };
  m['twitter'] = {
    card: tw['card'] ?? 'summary_large_image',
    ...(tw['image'] ? { images: [tw['image']] } : {}),
  };
  const canonical = head.links?.find(l => l['rel'] === 'canonical')?.['href'];
  if (canonical) m['alternates'] = { canonical };
  return m as Metadata;
}

async function load(route: AnyRoute, rawParams: unknown) {
  const params = ((await rawParams) ?? {}) as Record<string, string>;
  const loaderData = route.options.loader ? await route.options.loader({ params }) : undefined;
  const head: Head = route.options.head?.({ loaderData, params }) ?? {};
  return { loaderData, head };
}

export function routeMetadata(route: AnyRoute) {
  return async ({ params }: { params?: Promise<unknown> }) => headToMetadata((await load(route, params)).head);
}

export function routePage(route: AnyRoute) {
  return async function Page({ params }: { params?: Promise<unknown> }) {
    const { loaderData, head } = await load(route, params);
    setLoaderData(loaderData);
    const Component = route.options.component!;
    return (
      <>
        {(head.scripts ?? []).map((s, i) => (
          <script key={i} type={s.type ?? 'application/ld+json'} dangerouslySetInnerHTML={{ __html: s.children ?? '' }} />
        ))}
        <Component />
      </>
    );
  };
}
