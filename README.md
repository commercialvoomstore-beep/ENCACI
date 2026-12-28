# ENCACI — site web (Next.js)

Site de l'entreprise de construction ENCACI (Abidjan, Côte d'Ivoire), `https://www.encaci.ci`.
Cette branche (`claude/nextjs-coolify`) est la version **Next.js 16 (App Router)** du site, prévue pour être
déployée avec **Coolify** sur un VPS Hostinger. Le contenu, les URL, les meta et les données structurées
sont identiques à la version TanStack Start de `main`.

## Développement

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production (282 pages statiques + API contact)
npm start        # serveur de production
```

## Architecture

- `src/app/` : routes Next.js. Chaque `page.tsx` délègue à une vue de `src/views/`.
- `src/views/` : contenu de chaque page (head SEO + JSON-LD + composant), repris du site d'origine.
- `src/compat/` : petite couche qui garde l'API `createFileRoute` / `Link` des vues (chargeur, `head`, liens avec `params`).
- `src/lib/` : données du site (services, métiers, location, SEO).
- `public/assets/` : images locales (servies en `/assets/…`, cache longue durée).
- `src/app/api/contact/route.ts` : envoi du formulaire de contact via Resend.
- Redirections (`next.config.mjs`) : anciennes URL `/services/amenagement-et-decoration` et `/services/amenagement-terrain-terrassement`.

## Déploiement sur Coolify (VPS Hostinger)

1. Dans Coolify : **New Resource → Application → Public/Private Repository**, choisir ce dépôt et la branche `claude/nextjs-coolify`.
2. **Build Pack : Dockerfile** (le `Dockerfile` à la racine construit l'image « standalone »). Port exposé : `3000`.
3. Variables d'environnement (onglet *Environment Variables*) :
   - `RESEND_API_KEY` : clé Resend pour le formulaire de contact ;
   - `RESEND_FROM_EMAIL` (facultatif) : expéditeur, par défaut `ENCACI <contact@encaci.ci>`.
4. Domaine : `https://www.encaci.ci` dans l'onglet *Domains* (Coolify gère le certificat HTTPS). Pointer l'enregistrement DNS `A` du domaine vers l'IP du VPS.
5. Activer le déploiement automatique (webhook GitHub) pour déployer à chaque push.
