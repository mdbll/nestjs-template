# Template Backend NestJS — Guide Essentiel

> Ce README couvre uniquement l’essentiel pour démarrer vite : installation, variables d’env, scripts NPM, base de données/Prisma, lancement local, Swagger et génération via Nest CLI.

---

## 1) Installation
```bash
# Cloner le projet
git clone <URL_DU_REPO>
cd <NOM_DU_PROJET>

# Installer les dépendances
npm ci

# Dupliquer l’environnement (adapter selon votre machine)
cp .env.example .env.development
```

> Le projet charge `.env.<NODE_ENV>` (ex: `.env.development`).

---

## 2) Variables d’environnement (minimal)
Créer/éditer **.env.development** :
```ini
NODE_ENV=development
PORT=3000

# PostgreSQL (démarré via docker-compose)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db

# JWT
JWT_ACCESS_SECRET=dev_access_secret
JWT_REFRESH_SECRET=dev_refresh_secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

# Mailing (dev: Mailtrap recommandé)
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USER=
MAIL_PASS=
MAIL_FROM="Template API <noreply@local.dev>"
```

> Adaptez `DATABASE_URL` et le bloc Mail si besoin.

---

## 3) Scripts NPM utiles
Ajoutez dans `package.json` si absent (notamment `start:db`) :
```json
{
  "scripts": {
    "start": "nest start",
    "start:dev": "NODE_ENV=development nest start --watch",
    "build": "nest build",
    "start:prod": "NODE_ENV=prod node dist/main.js",

    "start:db": "docker compose up --build -d", // ⬅️ démarre la DB (docker-compose)
    "stop:db": "docker compose down",

    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:deploy": "prisma migrate deploy",
    "prisma:reset": "prisma migrate reset",
    "prisma:studio": "prisma studio"
  }
}
```

---

## 4) Base de données & Prisma
### a) Démarrer la base locale (docker-compose)
```bash
npm run start:db
```

### b) Générer le client Prisma
```bash
npx prisma generate
```

### c) Créer une migration (après modification de `prisma/schema.prisma`)
```bash
npx prisma format
npx prisma migrate dev --name <nom_migration>
```

### d) Appliquer les migrations existantes (après `git pull`)
```bash
npx prisma migrate dev
```

### e) Reset complet de la DB (⚠️ supprime les données locales)
```bash
npx prisma migrate reset
```

### f) Inspecter la DB
```bash
npx prisma studio
```

---

## 5) Lancer l’API en local
```bash
# 1) Démarrer la DB	npm run start:db
# 2) Appliquer les migrations	npx prisma migrate dev
# 3) Lancer l’API	npm run start:dev
```
API dispo sur **http://localhost:3000**.

---

## 6) Accéder à la doc (Swagger)
- Ouvrir **http://localhost:3000/docs**
- Cliquer sur **Authorize** et coller un **Bearer Token** si requis

---

## 7) Génération avec Nest CLI
```bash
# Module
npx nest g module users

# Service
npx nest g service users

# Controller
npx nest g controller users --no-spec

# Ressource complète (module + service + controller + DTOs CRUD)
npx nest g resource users
```

---

## 8) Quick Start (copier/coller)
```bash
git clone <URL> && cd <PROJET>
npm ci
cp .env.development.example .env.development
npm run start:db
npx prisma generate
npx prisma migrate dev
npm run start:dev
# docs → http://localhost:3000/docs
```

---

### Notes
- Si la DB ne démarre pas : `docker compose logs -f`
- Si Prisma râle : vérifiez `DATABASE_URL` et relancez `npx prisma generate`
- Si Swagger ne s’ouvre pas : vérifiez que l’API écoute bien sur `PORT` indiqué

