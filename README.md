# Site du cabinet — Gynécologie & Obstétrique

Site vitrine bilingue (français / arabe) d'un cabinet de gynécologie-obstétrique en Tunisie.
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Lucide.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000  →  redirige vers /fr
npm run build && npm start
```

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Nom, titre, biographie, diplômes, expérience, photo | `src/config/site.ts` → `doctor` |
| Téléphone, WhatsApp, e-mail, adresse, carte | `src/config/site.ts` → `contact` |
| Horaires | `src/config/site.ts` → `openingHours` |
| Soins proposés (activer / désactiver) | `src/config/site.ts` → `services` |
| Réseaux sociaux, témoignages, mentions légales | `src/config/site.ts` |
| Tous les textes du site | `src/i18n/dictionaries/fr.ts` et `ar.ts` |
| Couleurs, typographie | `src/app/globals.css` (`@theme`) |

- Les valeurs `null` s'affichent « À confirmer » ; les textes entre `[crochets]` sont des **placeholders** à remplacer.
- Photo : déposer l'image dans `public/images/` puis renseigner `doctor.portrait`.
- La carte Google Maps s'affiche dès que `contact.mapQuery` est renseigné.
- Les témoignages n'apparaissent que s'ils existent **et** ont été autorisés par écrit.
- ⚠️ Tous les contenus médicaux doivent être relus et validés par le médecin avant publication.

## Formulaires

Les demandes (rendez-vous et contact) sont envoyées par e-mail via [Resend](https://resend.com) (simple `fetch`, aucune dépendance).
Copier `.env.example` en `.env.local` et renseigner `RESEND_API_KEY`, `CLINIC_INBOX`, `MAIL_FROM` et `NEXT_PUBLIC_SITE_URL`.

- En développement sans configuration : l'envoi est simulé (aucune donnée n'est journalisée).
- En production sans configuration : le formulaire affiche une erreur et propose téléphone / WhatsApp.
- Validation côté client et serveur, champ anti-spam invisible, limitation de débit, aucune donnée dans les URL ni les logs.

## Structure

```
src/
  app/[lang]/            pages (fr, ar) — accueil, a-propos, soins, rendez-vous, contact, légal
  app/api/               routes des formulaires
  app/sitemap.ts, robots.ts, global-not-found.tsx
  proxy.ts               redirection vers la langue (/ → /fr)
  config/site.ts         ⭐ informations du cabinet
  i18n/                  traductions + configuration des langues (RTL pour l'arabe)
  components/            layout, sections, formulaires, UI
  lib/                   SEO (métadonnées, JSON-LD), validation, liens tel/WhatsApp
```
