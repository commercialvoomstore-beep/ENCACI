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
- `src/app/api/contact/route.ts` : envoi du formulaire de contact par Microsoft 365 (Microsoft Graph).
- Redirections (`next.config.mjs`) : anciennes URL `/services/amenagement-et-decoration` et `/services/amenagement-terrain-terrassement`.

## Déploiement sur Coolify (VPS Hostinger)

1. Dans Coolify : **New Resource → Application → Public/Private Repository**, choisir ce dépôt et la branche `claude/nextjs-coolify`.
2. **Build Pack : Dockerfile** (le `Dockerfile` à la racine construit l'image « standalone »). Port exposé : `3000`.
3. Variables d'environnement (onglet *Environment Variables*) :
   - `MS_TENANT_ID`, `MS_CLIENT_ID`, `MS_CLIENT_SECRET` : application Microsoft Entra (voir ci-dessous) ;
   - `MS_SENDER` (facultatif) : boîte qui envoie et reçoit les demandes, par défaut `contact@encaci.ci`.
4. Domaine : `https://www.encaci.ci` dans l'onglet *Domains* (Coolify gère le certificat HTTPS). Pointer l'enregistrement DNS `A` du domaine vers l'IP du VPS.
5. Activer le déploiement automatique (webhook GitHub) pour déployer à chaque push.

### Formulaire de contact avec Microsoft 365

Le formulaire envoie la demande à `contact@encaci.ci` via l'API Microsoft Graph (pas de mot de passe de messagerie stocké) :

1. Centre d'administration Entra (entra.microsoft.com) → *Inscriptions d'applications* → *Nouvelle inscription* (nom : `ENCACI site web`).
2. *Autorisations d'API* → *Microsoft Graph* → *Autorisations de l'application* → `Mail.Send` → *Accorder le consentement administrateur*.
3. *Certificats et secrets* → nouveau secret client : copier sa **valeur** dans `MS_CLIENT_SECRET`. L'ID de l'application (client) et l'ID de l'annuaire (tenant) vont dans `MS_CLIENT_ID` et `MS_TENANT_ID`.
4. Recommandé : limiter l'application à la seule boîte `contact@encaci.ci` avec une stratégie d'accès aux applications Exchange Online (`New-ApplicationAccessPolicy`), sinon `Mail.Send` permet d'écrire depuis toutes les boîtes du tenant.
