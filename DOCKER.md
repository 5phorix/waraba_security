# Docker - Waraba Security

Configuration Docker production-ready pour le projet Next.js Waraba Security.

## 🎯 Bonnes pratiques implémentées

### 1. **Multi-stage Build** (Dockerfile)
- Build stage : compile le projet
- Runtime stage : image minimale avec uniquement les dépendances de production
- Réduit la taille de l'image (~ 70% plus petite)

### 2. **Sécurité**
- ✅ Utilisateur non-root (nextjs:1001)
- ✅ Image Alpine (~ 50 Mo vs 300+ Mo Ubuntu)
- ✅ Dépendances minimales

### 3. **Gestion des processus**
- ✅ dumb-init pour signaux PID 1
- ✅ HEALTHCHECK intégré
- ✅ Proper shutdown handling

### 4. **Optimisation des layers**
- ✅ Cache des dépendances npm
- ✅ Order des COPY pour maximiser le cache
- ✅ npm cache clean après installation

### 5. **Hot reload en développement**
- Service `dev` avec Dockerfile.dev
- Volumes montés pour modifications en temps réel
- npm run dev active le hot reload

## 📦 Architecture des images

```
waraba-security:latest (production)
├─ Size: ~ 150-200 MB
├─ User: nextjs (non-root)
├─ CMD: npm start
└─ Healthcheck: ✅ Inclus

waraba-security:dev (développement)
├─ Size: ~ 400-500 MB (inclut dev dependencies)
├─ User: nextjs
├─ CMD: npm run dev
└─ Volumes: Montés pour hot reload
```

## 🚀 Utilisation

### Production
```bash
# Build et démarrer
docker compose up -d

# Logs
docker compose logs -f app

# Arrêter
docker compose down
```

### Développement avec hot reload
```bash
# Démarrer le service de développement
docker compose --profile dev up -d dev

# Accès: http://localhost:3001
docker compose --profile dev logs -f dev
```

### Commandes utiles
```bash
# Rebuild l'image
docker compose build --no-cache

# Accéder au shell du conteneur
docker compose exec app sh

# Vérifier la santé
docker compose ps

# Nettoyer tout
docker compose down -v
```

## 📊 Configuration docker-compose.yml

| Service | Port | ENV | Volume | Healthcheck |
|---------|------|-----|--------|------------|
| app | 3000 | production | ❌ Non | ✅ Oui |
| dev | 3001 | development | ✅ Oui | ❌ Non |

## 🔍 Variables d'environnement

### Production (app)
```
NODE_ENV=production
```

### Développement (dev)
```
NODE_ENV=development
```

## ⚡ Performance

- **Build cache** : Réutilisation des layers entre builds
- **Image size** : ~ 150 MB (production) vs 400 MB (dev)
- **Startup time** : ~ 2-3 secondes
- **Hot reload** : Instantané en développement

## 🛡️ Sécurité

- ✅ Non-root user
- ✅ Alpine Linux (surface d'attaque réduite)
- ✅ npm ci au lieu de npm install
- ✅ Production dependencies uniquement
- ✅ Health checks

## 📝 Notes

- Les Dockerfiles utilisent Alpine pour la légèreté
- dumb-init gère correctement les signaux (SIGTERM)
- Le health check utilise wget (disponible dans Alpine)
- Le service dev peut être lancé seul avec `--profile dev`

## 🔧 Troubleshooting

**Le conteneur s'arrête immédiatement ?**
```bash
docker compose logs app
```

**Port déjà utilisé ?**
```bash
docker compose down
# Modifier le port dans docker-compose.yml
docker compose up -d
```

**Cache problématique ?**
```bash
docker compose build --no-cache
docker compose up -d
```
