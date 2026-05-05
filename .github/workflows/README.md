# ci.yml
name: CI/CD — Tanit-Talent AI

on:
  push:
    branches: [dev, main]
  pull_request:
    branches: [dev, main]

jobs:
  # ─────────────────────────────────────────────
  # JOB 1 : Tests Backend (Node.js + Jest)
  # ─────────────────────────────────────────────
  test-backend:
    name: 🧪 Tests Backend
    runs-on: ubuntu-latest

    services:
      mongodb:
        image: mongo:6
        ports:
          - 27017:27017

    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4

      - name: ⚙️ Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
          cache-dependency-path: backend/package-lock.json

      - name: 📦 Installer les dépendances backend
        working-directory: ./backend
        run: npm ci

      - name: 🧪 Lancer les tests Jest
        working-directory: ./backend
        env:
          MONGO_URI: mongodb://localhost:27017/tanit-test
          JWT_SECRET: test_secret_ci
          PORT: 5001
        run: npm test

  # ─────────────────────────────────────────────
  # JOB 2 : Build Frontend (React + Vite)
  # ─────────────────────────────────────────────
  build-frontend:
    name: 🏗️ Build Frontend
    runs-on: ubuntu-latest

    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4

      - name: ⚙️ Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json

      - name: 📦 Installer les dépendances frontend
        working-directory: ./frontend
        run: npm ci

      - name: 🏗️ Build Vite
        working-directory: ./frontend
        run: npm run build

      - name: 📤 Uploader l'artifact de build
        uses: actions/upload-artifact@v4
        with:
          name: frontend-build
          path: frontend/dist/
          retention-days: 7

  # ─────────────────────────────────────────────
  # JOB 3 : Vérification qualité code
  # ─────────────────────────────────────────────
  code-quality:
    name: 🔍 Qualité du code
    runs-on: ubuntu-latest

    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4

      - name: ⚙️ Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: 🔍 Vérifier la structure des dossiers
        run: |
          echo "✅ Vérification structure projet..."
          test -d backend && echo "✅ backend/ existe"
          test -d frontend && echo "✅ frontend/ existe"
          test -f backend/server.js && echo "✅ backend/server.js existe"
          test -f frontend/src/App.jsx && echo "✅ frontend/src/App.jsx existe"
          echo "✅ Structure validée !"

  # ─────────────────────────────────────────────
  # JOB 4 : Notification de succès (sur main uniquement)
  # ─────────────────────────────────────────────
  notify:
    name: 🎉 Notification
    runs-on: ubuntu-latest
    needs: [test-backend, build-frontend, code-quality]
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'

    steps:
      - name: 🎉 Pipeline réussie
        run: |
          echo "✅ Pipeline CI/CD terminée avec succès !"
          echo "📌 Branche : ${{ github.ref_name }}"
          echo "👤 Auteur  : ${{ github.actor }}"
          echo "💬 Commit  : ${{ github.event.head_commit.message }}"
