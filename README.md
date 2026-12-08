# Waraba Security

Site Next.js de présentation de Waraba Security, consacré à la surveillance et au gardiennage par des agents en Centre-Val de Loire. L'assistant est guidé : il ne fait appel à aucun service d'IA.

## Développement

```bash
npm install
npm run dev
```

Le site est accessible sur <http://localhost:3000>. Pour les vérifications : `npm run lint`, `npm run build` et `node --test tests/devis.test.mjs`.

## Demandes de devis

Le formulaire enregistre les demandes dans Supabase et envoie une notification via Resend à `contact@warabasecurity.fr`. Aucune commande ne peut être passée sur le site.

1. Créer un projet Supabase et appliquer la migration [`supabase/migrations/20261207000000_create_quote_requests.sql`](supabase/migrations/20261207000000_create_quote_requests.sql), par exemple depuis l'éditeur SQL Supabase. La table utilise RLS sans politique d'accès public ; la clé de service reste exclusivement côté serveur.
2. Configurer Resend et vérifier le domaine utilisé pour l'adresse d'expédition.
3. Créer un fichier `.env.local` non versionné :

```dotenv
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_SERVICE_ROLE_KEY=votre-cle-service
RESEND_API_KEY=votre-cle-resend
RESEND_FROM_EMAIL=Waraba Security <devis@votre-domaine-verifie.fr>
```

Redémarrer le serveur après modification. Sans ces variables, le formulaire affiche une indisponibilité et propose l'adresse de contact ; il ne prétend pas avoir envoyé la demande. Si l'enregistrement réussit mais que la notification échoue, l'utilisateur en est informé et peut écrire directement à Waraba. Consulter les demandes dans la table Supabase et les journaux serveur pour suivre les erreurs de notification.

Avant la mise en production, prévoir une protection anti-spam et une limitation de débit adaptées à l'hébergement, une procédure de consultation et suppression des demandes, ainsi que la durée de conservation. Ne jamais exposer la clé de service Supabase au navigateur.

## Vidéo d'accueil

L'accueil utilise `public/hero/hero_waraba_optimise.mp4` par défaut. Cette version est recadrée et compressée pour le web ; l'original est conservé dans `public/hero/hero_waraba.mp4`. Pour utiliser une autre vidéo, définir `NEXT_PUBLIC_HERO_VIDEO_URL` lors de la construction. La vidéo est muette et redémarre automatiquement en boucle. Une image reste affichée si la vidéo ne peut pas être chargée ou si le visiteur préfère réduire les animations.

## Avant publication

Compléter et vérifier les mentions légales et la politique de confidentialité (identité de l'entreprise, autorisation CNAPS, hébergeur, durée de conservation et éventuels transferts de données). Vérifier également l'URL publique configurée dans les métadonnées, `app/robots.ts` et `app/sitemap.ts`, les coordonnées et le domaine d'envoi Resend. Ne pas publier les pages juridiques en l'état.
