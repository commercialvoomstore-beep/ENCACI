<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use TanStack file routes with shared ENCACI navigation/footer in the root shell; this keeps content pages addressable and consistent.
- Model service and sub-service pages as nested dynamic routes backed by centralized site data; this keeps all 58 offerings in six domains linkable and maintainable.
- Keep site content and locally imported ENCACI visuals in `src/lib/site-data.ts` and `src/assets`; this keeps source media centralized and avoids broken external assets.
- Keep long-form gros œuvre copy in a dedicated content map keyed by offering ID; it preserves the shared service template while allowing each supplied page to remain distinct.
- Contact form prepares a WhatsApp message for visitor confirmation rather than implying a completed submission; no backend or confirmed email address is connected.
- Scope scroll-reveal behavior to the home page and progressively enhance only below-fold elements; this keeps server-rendered content visible without JavaScript and respects reduced motion.
- Keep the public sitemap aligned with the six service families and their leaf pages; static discoverability does not depend on client rendering.
- Remaining offering pages use generated SEO content and a central related-offerings map in `src/lib/extra-content.ts`; one template keeps internal linking consistent across all 58 pages.
- Keep supplied long-form specialty copy in `src/lib/specialty-content.ts` and render each entry conditionally in the shared specialty route; this enriches individual trades without changing sibling pages.
- Pages flagged as not indexed get unique long-form content (method steps, Abidjan context, extra FAQ) in `src/lib/deep-content.ts`, rendered by the shared service routes with FAQPage and BreadcrumbList JSON-LD; this differentiates pages built from the shared template.
- New trade pages (67 building trades beyond the first 14) live in `src/lib/new-specialties-{a,b,c1,c2,c3,c4}.ts` as compact definitions, expanded by `src/lib/new-specialties.ts` into specialty list entries, rich content, meta and internal links; reuse existing local images with unique alt text.

- Branche `claude/nextjs-coolify` : version Next.js 16 (App Router) du site pour Coolify ; les routes TanStack deviennent des vues (`src/views`) rendues par `src/app/**/page.tsx` via `src/compat`, les images sont servies depuis `public/assets`. `main` reste la version TanStack Start synchronisée avec Lovable : ne pas fusionner cette branche dans `main`.
