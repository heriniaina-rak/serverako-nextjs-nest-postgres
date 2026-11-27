# Next.js + NestJS + PostgreSQL — modèle Serverako

Monorepo : un frontend **Next.js 16** (`apps/web`) et un backend **NestJS 12** (`apps/api`) reliés à
**PostgreSQL**. Une petite liste de notes, à remplacer par votre code.

```
navigateur ──HTTPS──▶ web (Next.js, public) ──réseau privé──▶ api (NestJS, privé) ──▶ Postgres
```

Le backend n'a pas d'adresse publique : seul le frontend l'appelle, côté serveur (Server Components,
Server Actions), par le réseau privé du projet.

## Déployer sur Serverako

1. Cliquez sur **Use this template** pour créer votre copie de ce dépôt.
2. Donnez accès à votre copie à la GitHub App Serverako.
3. Dans votre projet Serverako : **+ Créer › Template › Next.js + NestJS + Postgres**, puis choisissez votre copie.

Serverako crée trois services sur ce même dépôt : `Postgres`, `api` (dossier racine `apps/api`) et
`web` (dossier racine `apps/web`). Chaque push redéploie les deux apps.

## Variables

| Service | Variable | Valeur donnée par Serverako |
|---|---|---|
| api | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |
| api | `PORT` | `3001` |
| web | `API_URL` | `http://api:3001` (réseau privé) |
| web | `PORT` | `3000` |

## En local

```bash
# backend
cd apps/api && npm install && DATABASE_URL=postgresql://… npm run build && npm start
# frontend (autre terminal)
cd apps/web && npm install && API_URL=http://localhost:3001 npm run dev
```

La table `notes` est créée au démarrage de l'API.
