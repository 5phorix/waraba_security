# 🐳 Waraba Security - Configuration Docker

Configuration Docker production-ready pour le projet Next.js Waraba Security avec les meilleures pratiques.

## 🎯 Démarrage rapide

### Production (image optimisée)
```bash
# Build et démarrer
./docker-helper.sh up

# Accès: http://localhost:3000
```

### Développement (avec hot reload)
```bash
# Démarrer le service de développement
./docker-helper.sh dev

# Accès: http://localhost:3001
# Les modifications sont reflétées en temps réel
```

### Logs et monitoring
```bash
# Logs production
./docker-helper.sh logs

# Logs développement
./docker-helper.sh dev-logs

# Status des conteneurs
./docker-helper.sh status

# Health check
./docker-helper.sh health
```

## 📦 Fichiers Docker créés

| Fichier | Description | Taille |
|---------|-------------|--------|
| **Dockerfile** | Image production optimisée (multi-stage) | 56 lignes |
| **Dockerfile.dev** | Image développement avec hot reload | 32 lignes |
| **docker-compose.yml** | Orchestration production + dev | 53 lignes |
| **.dockerignore** | Fichiers exclus du build | Auto |
| **docker-helper.sh** | Script helper pour simplifier les commandes | 159 lignes |
| **DOCKER.md** | Documentation détaillée des configurations | 145 lignes |

## ✨ Bonnes pratiques implémentées

### 1️⃣ **Multi-stage Build**
```dockerfile
FROM node:20-alpine AS builder     # Stage 1: compile
FROM node:20-alpine                # Stage 2: runtime (image légère)
```
- ✅ Image production ~ 150 MB (vs 400+ sans multi-stage)
- ✅ Zéro dépendances de build dans l'image finale

### 2️⃣ **Sécurité**
```dockerfile
USER nextjs    # Utilisateur non-root
```
- ✅ Utilisateur non-root (uid:1001)
- ✅ Alpine Linux (surface d'attaque minimale)
- ✅ Dépendances production uniquement

### 3️⃣ **Gestion des processus**
```dockerfile
ENTRYPOINT ["dumb-init", "--"]  # Gestion correcte des signaux PID 1
```
- ✅ dumb-init pour le signal handling
- ✅ Graceful shutdown
- ✅ Zombie processes évités

### 4️⃣ **Health Checks**
```yaml
healthcheck:
  test: ["CMD", "wget", "--quiet", "--spider", "http://localhost:3000"]
  interval: 30s
```
- ✅ Vérification automatique de la santé du conteneur
- ✅ Restart automatique si non-réactif
- ✅ Visible dans `docker ps`

### 5️⃣ **Optimisation du cache**
```dockerfile
RUN npm ci                    # Déterministe vs npm install
RUN npm cache clean --force   # Réduit la taille
```
- ✅ Cache des layers docker utilisé efficacement
- ✅ Rebuild rapide après changements de code
- ✅ Pas de cache npm inutile

## 🚀 Commandes utiles

```bash
# Script helper (recommandé)
./docker-helper.sh [command]

# Ou directement avec docker-compose

# Production
docker compose up -d                    # Démarrer
docker compose logs -f app              # Logs
docker compose down                     # Arrêter

# Développement
docker compose --profile dev up -d dev  # Démarrer
docker compose --profile dev logs -f    # Logs
docker compose down                     # Arrêter

# Maintenance
docker compose build --no-cache         # Rebuild sans cache
docker compose exec app sh              # Shell dans le conteneur
docker compose ps                       # Status
docker compose down -v                  # Nettoyer (volumes inclus)
```

## 📊 Architecture des images

### Production (waraba-security:latest)
```
Size:        ~150-180 MB
Base:        node:20-alpine
User:        nextjs (non-root)
Port:        3000
Health:      ✅ Inclus
Cmd:         npm start
Volumes:     Aucun (données persistantes externes)
```

### Développement (waraba-security:dev)
```
Size:        ~400-500 MB (inclut dev dependencies)
Base:        node:20-alpine
User:        nextjs (non-root)
Port:        3001
Health:      ❌ Non (dev seulement)
Cmd:         npm run dev
Volumes:     ✅ Montés (hot reload)
  - .:/app
  - /app/node_modules
  - /app/.next
```

## 🔄 Workflow de développement

```bash
# 1. Cloner et installer
git clone ...
cd waraba-security
npm install

# 2. Développer localement ou en conteneur
# Option A: Local (npm run dev)
npm run dev

# Option B: Conteneur avec hot reload
./docker-helper.sh dev

# 3. Tester en production (simulation)
./docker-helper.sh up

# 4. Déployer
# (voir .github/workflows ou documentation de déploiement)
```

## 🔍 Troubleshooting

### Le conteneur s'arrête immédiatement
```bash
docker compose logs app
# Regarder les erreurs et les corriger
```

### Port déjà utilisé
```bash
# Modifier dans docker-compose.yml
ports:
  - "3000:3000"  # Changer 3000 à un autre port

# Ou utiliser:
docker compose down
```

### Cache problématique
```bash
./docker-helper.sh rebuild
# ou
docker compose build --no-cache
docker compose up -d
```

### Accès au shell du conteneur
```bash
./docker-helper.sh shell
# ou
docker compose exec app sh
```

## 📚 Documentation complète

Voir [DOCKER.md](./DOCKER.md) pour :
- Configuration détaillée
- Variables d'environnement
- Performance et optimisations
- Sécurité avancée
- Troubleshooting complet

## 🎯 Points clés de qualité

| Aspect | ✅ Implémenté |
|--------|-------------|
| Multi-stage build | Oui |
| Non-root user | Oui |
| Alpine Linux | Oui |
| dumb-init | Oui |
| Health checks | Oui |
| npm ci (déterministe) | Oui |
| Cache optimization | Oui |
| .dockerignore | Oui |
| Dev mode (hot reload) | Oui |
| Helper script | Oui |
| Documentation | Oui |

## 📝 Prochaines étapes

1. ✅ Docker configuration complète
2. ⏭️ Configurer CI/CD (GitHub Actions, etc.)
3. ⏭️ Ajouter secrets management
4. ⏭️ Configurer registry (Docker Hub, ECR, etc.)
5. ⏭️ Orchestration (Kubernetes, Docker Swarm, etc.)

---

**Questions ou besoin d'aide ?** Voir [DOCKER.md](./DOCKER.md)
