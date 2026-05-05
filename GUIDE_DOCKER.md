# 🐳 Guide Docker — Tanit-Talent AI
## Pour débutants complets

---

## 📚 C'est quoi Docker ? (en 2 minutes)

Imaginez que votre application est une plante exotique.
Pour qu'elle pousse, elle a besoin d'un sol précis, d'une température exacte, d'une certaine humidité.

**Sans Docker** : "Ça marche sur mon PC mais pas sur le tien !"
→ Chaque développeur a une machine différente → problèmes partout.

**Avec Docker** : On met la plante dans une **serre portable** (conteneur)
→ La serre contient exactement ce dont elle a besoin
→ Elle fonctionne identiquement partout : votre PC, le serveur, le PC d'un collègue.

### Les 3 concepts clés

| Concept | Analogie | Explication |
|---------|----------|-------------|
| **Image** | Recette de cuisine | Blueprint de votre application |
| **Conteneur** | Plat cuisiné | Instance en cours d'exécution |
| **docker-compose** | Chef cuisinier | Orchestre plusieurs conteneurs |

---

## 🗂️ Fichiers ajoutés à votre projet

```
tanit-talent-ai/
├── backend/
│   ├── Dockerfile          ← 🆕 Recette du conteneur backend
│   └── .dockerignore       ← 🆕 Fichiers à exclure du conteneur
├── frontend/
│   ├── Dockerfile          ← 🆕 Recette du conteneur frontend
│   ├── vite.config.js          ← 🆕 Config serveur web
│   └── .dockerignore       ← 🆕 Fichiers à exclure
└── docker-compose.yml      ← 🆕 Chef d'orchestre de tout
```

---

## ⚙️ Installation (une seule fois)

### 1. Installer Docker Desktop

Téléchargez Docker Desktop sur : **https://www.docker.com/products/docker-desktop**

- Windows : télécharger l'installeur `.exe`
- Mac : télécharger l'installeur `.dmg`
- Linux Ubuntu :
  ```bash
  sudo apt update
  sudo apt install docker.io docker-compose -y
  sudo usermod -aG docker $USER
  # Redémarrer la session
  ```

### 2. Vérifier l'installation
```bash
docker --version
# ✅ Docker version 24.x.x

docker compose version
# ✅ Docker Compose version v2.x.x
```

---

## 🚀 Lancer le projet (étape par étape)

### Étape 1 : Placer les fichiers Docker dans votre projet

Copiez les fichiers Docker dans votre projet existant :

```
tanit-talent-ai/
├── backend/
│   ├── Dockerfile          ← copier ici
│   ├── .dockerignore       ← copier ici
│   └── ... (vos fichiers existants)
├── frontend/
│   ├── Dockerfile          ← copier ici
│   ├── nginx.conf          ← copier ici
│   ├── .dockerignore       ← copier ici
│   └── ... (vos fichiers existants)
└── docker-compose.yml      ← copier à la RACINE
```

### Étape 2 : Ouvrir un terminal à la racine du projet

```bash
# Vérifier qu'on est au bon endroit (on doit voir docker-compose.yml)
ls
# → backend/  frontend/  docker-compose.yml  README.md ...
```

### Étape 3 : Construire et démarrer tous les conteneurs

```bash
docker compose up --build
```

**Ce qui se passe (attendez ~2-3 minutes la première fois) :**
```
[+] Building...
 ✔ mongodb     Pulled                    → MongoDB téléchargé
 ✔ backend     Built                     → Image backend construite
 ✔ frontend    Built                     → Image frontend construite
[+] Running...
 ✔ tanit-mongodb   Started               → MongoDB démarre
 ✔ tanit-backend   Started               → Backend démarre
 ✔ tanit-frontend  Started               → Frontend démarre
```

### Étape 4 : Accéder à l'application

Ouvrez votre navigateur :

| Service | URL | Description |
|---------|-----|-------------|
| 🌐 Frontend | http://localhost:3000 | L'application React |
| ⚙️ Backend API | http://localhost:5000/api/health | Vérifier l'API |
| 🍃 MongoDB | localhost:27017 | Via MongoDB Compass |

---

## 📋 Commandes Docker essentielles

### Démarrer / Arrêter

```bash
# Démarrer en arrière-plan (sans logs visibles)
docker compose up -d

# Démarrer avec les logs visibles (recommandé pour déboguer)
docker compose up

# Arrêter tous les conteneurs (données conservées)
docker compose down

# Arrêter ET supprimer les volumes (⚠️ efface les données MongoDB !)
docker compose down -v
```

### Voir l'état des conteneurs

```bash
# Voir si les conteneurs tournent
docker compose ps

# Résultat attendu :
# NAME              STATUS          PORTS
# tanit-mongodb     Up              0.0.0.0:27017->27017/tcp
# tanit-backend     Up              0.0.0.0:5000->5000/tcp
# tanit-frontend    Up              0.0.0.0:3000->80/tcp
```

### Voir les logs (très utile pour déboguer)

```bash
# Logs de tous les services
docker compose logs

# Logs d'un service précis
docker compose logs backend
docker compose logs frontend
docker compose logs mongodb

# Logs en temps réel (suivre les nouveaux messages)
docker compose logs -f backend
```

### Reconstruire après modification du code

```bash
# Si vous modifiez le code backend ou frontend
docker compose up --build

# Reconstruire un seul service
docker compose up --build backend
```

### Entrer dans un conteneur (comme SSH)

```bash
# Entrer dans le conteneur backend
docker compose exec backend sh

# Entrer dans MongoDB
docker compose exec mongodb mongosh -u admin -p tanit2024
```

---

## 🔧 Résolution des problèmes courants

### ❌ "Port already in use"
Le port est déjà utilisé par un autre programme.

```bash
# Voir quel programme utilise le port 3000
# Sur Mac/Linux :
lsof -i :3000

# Changer le port dans docker-compose.yml :
ports:
  - "3001:80"   # ← changer 3000 en 3001
```

### ❌ Le backend ne se connecte pas à MongoDB

Vérifiez les logs :
```bash
docker compose logs backend
```

Si vous voyez "Authentication failed", vérifiez que MONGO_URI dans docker-compose.yml correspond bien aux credentials MongoDB.

### ❌ "Cannot find module"

Le code a été modifié mais le conteneur n'a pas été reconstruit.
```bash
docker compose up --build
```

### ❌ Les données MongoDB sont perdues

C'est normal si vous avez fait `docker compose down -v`.
Utilisez `docker compose down` (sans `-v`) pour conserver les données.

---

## 🔄 Workflow quotidien recommandé

```bash
# Matin : démarrer le projet
docker compose up -d

# Travailler sur le code...
# (modifier les fichiers normalement)

# Après modification du backend ou frontend
docker compose up --build -d

# Voir les logs si problème
docker compose logs -f backend

# Soir : arrêter proprement
docker compose down
```

---

## 🏗️ Architecture des conteneurs

```
Votre navigateur
       │
       ↓ http://localhost:3000
┌─────────────────┐
│   FRONTEND      │  Nginx sert les fichiers React
│   (vite:80)    │  Redirige /api/* → backend
└────────┬────────┘
         │ http://backend:5000
         ↓
┌─────────────────┐
│   BACKEND       │  Node.js/Express
│   (node:5000)   │  Gère l'authentification, les offres...
└────────┬────────┘
         │ mongodb://mongodb:27017
         ↓
┌─────────────────┐
│   MONGODB       │  Base de données
│   (mongo:27017) │  Stocke users, offres, candidatures
└─────────────────┘

Tous dans le même réseau Docker "tanit-network"
```

---

## ✅ Checklist de vérification

Après `docker compose up --build`, vérifiez :

- [ ] `docker compose ps` → 3 conteneurs avec status "Up"
- [ ] http://localhost:3000 → Page de login visible
- [ ] http://localhost:5000/api/health → `{"status":"OK"}`
- [ ] Créer un compte → Connexion fonctionne
- [ ] Voir la liste des offres
- [ ] Mettre à jour le profil

Si tout est ✅ : votre application Docker fonctionne parfaitement ! 🎉
