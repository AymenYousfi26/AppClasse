# ============================================================
# 🐳 DOCKERFILE — BACKEND (Node.js + Express)
# ============================================================

FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

# Créer le dossier uploads pour les CV
RUN mkdir -p uploads

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
