# 🌟 Tanit-Talent AI — Espace Candidat

Plateforme de matching emploi intelligente pour la Tunisie.

## 🗂️ Structure du projet

```
tanit-talent-ai/
├── frontend/          # React + Vite
│   └── src/
│       ├── pages/     # LoginPage, RegisterPage, OffresPage, ProfilPage, CandidaturesPage
│       ├── components/ # Navbar, PrivateRoute
│       ├── services/  # api.js (axios)
│       └── context/   # AuthContext
├── backend/           # Node.js + Express
│   ├── models/        # User, Offre, Candidature (MongoDB)
│   ├── routes/        # auth, profile, offres, candidatures
│   ├── controllers/   # authController
│   ├── middleware/    # auth (JWT)
│   └── tests/         # Jest tests
└── .github/workflows/ # CI/CD GitHub Actions
```

## 🚀 Lancer le projet en local

### Prérequis
- Node.js 18+
- MongoDB en local ou MongoDB Atlas

### Backend
```bash
cd backend
cp .env.example .env   # Remplir les variables
npm install
npm run dev            # Port 5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev            # Port 5173
```

## 🔗 API Endpoints

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | /api/auth/register | Créer un compte |
| POST | /api/auth/login | Se connecter |
| GET | /api/profile/me | Mon profil |
| PUT | /api/profile/me | Mettre à jour profil |
| POST | /api/profile/cv | Upload CV |
| GET | /api/offres | Liste des offres |
| GET | /api/offres/:id | Détail d'une offre |
| POST | /api/candidatures | Postuler |
| GET | /api/candidatures/mes | Mes candidatures |

## 🔀 Workflow Git

```bash
# Chaque membre travaille sur sa branche
git checkout dev
git pull origin dev
git checkout -b feature/ma-fonctionnalite

# Travailler, committer...
git add .
git commit -m "feat: description de la fonctionnalité"
git push origin feature/ma-fonctionnalite

# Créer une Pull Request vers dev sur GitHub
```

## ⚙️ CI/CD GitHub Actions

Le pipeline se déclenche automatiquement à chaque push ou PR vers `dev` et `main` :
1. **Tests Backend** — Jest avec MongoDB de test
2. **Build Frontend** — Vite build
3. **Qualité code** — Vérification structure

## 🛠️ Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | React 18, Vite, React Router |
| Backend | Node.js, Express |
| Base de données | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Upload | Multer (PDF/DOCX) |
| CI/CD | GitHub Actions |
