# 🚀 Portfolio AR.GANSORE

Portfolio web moderne, performant et interactif pour **Abdoul Razak GANSORE**.  
Ingénieur IA & Data Scientist | Développeur Mobile Full-Stack.

## ✨ Caractéristiques

- **Data Lab ⭐ :** 4 widgets interactifs simulant des flux de données IA (Recharts, D3 context, logs temps réel).
- **Design System :** "Sahel Digital Premium" (Sombre, accents Orange Soleil BF #F97316 & Cyan Tech).
- **Animations :** Réseau de neurones animé (Canvas), Framer Motion, GSAP.
- **i18n :** Support complet Français & Anglais (persistance localStorage).
- **Architecture :** React 18 + Vite + TypeScript (mode strict) + Tailwind CSS.
- **DevOps :** Docker-Ready, déploiement optimisé via Coolify (multi-stage build).

## 🛠️ Stack Technique

- **Frontend :** React, TypeScript, Tailwind CSS
- **Animations :** Framer Motion, Canvas API
- **Visualisation :** Recharts, Lucide Icons
- **Infrastructure :** Docker, Nginx, Coolify

## 🚀 Installation Locale

1. Cloner le dépôt.
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
4. Ouvrir [http://localhost:3000](http://localhost:3000).

## 🐳 Déploiement (Coolify / Docker)

Le projet est configuré pour être déployé automatiquement via Docker sur un VPS géré par Coolify.

1. Connectez votre dépôt GitHub à Coolify.
2. Utilisez le `Dockerfile` à la racine (multi-stage build optimisé).
3. Port exposé : `3000` (mappé vers le port 80 de Nginx).
4. Ajoutez les variables d'environnement (`VITE_SUPABASE_URL`, etc.) dans l'interface Coolify.

---

*Portfolio v2.0 — Abdoul Razak GANSORE — Ouagadougou, Burkina Faso 🇧🇫*
