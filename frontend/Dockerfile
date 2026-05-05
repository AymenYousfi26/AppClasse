# ============================================================
# 🐳 DOCKERFILE — FRONTEND (React + Vite)
# Sans Nginx — on utilise directement le serveur Vite
# ============================================================

# Image de base Node.js 18 légère
FROM node:18-alpine

# Dossier de travail dans le conteneur
WORKDIR /app

# Copier les fichiers de dépendances en premier (cache Docker)
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier tout le code source
COPY . .

# Exposer le port 5173 (port par défaut de Vite)
EXPOSE 5173

# Démarrer le serveur Vite
# --host 0.0.0.0 = accessible depuis l'extérieur du conteneur
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
