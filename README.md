# 🏦 eBank – Application de gestion bancaire

Application web de gestion d’une banque développée dans le cadre d’un contrôle académique,
en utilisant **Spring Boot** pour le Back-end et **React JS** pour le Front-end.

---

## 👥 Réalisé par
- **Fatima Zahra Layachi**
- **Imane Bettache**

Nom affiché dans l’application :  
👉 **Fati & Imane Bank**

---

## 🎯 Objectif du projet

Mettre en place une application bancaire sécurisée permettant :
- L’authentification par rôles
- La gestion des clients et des comptes bancaires
- La consultation du tableau de bord client
- L’exécution de virements bancaires
- La sécurisation complète via **JWT et Spring Security**

---

## 🧩 Technologies utilisées

### 🔙 Back-end
- Spring Boot 3
- Spring Security
- JWT (JJWT)
- Spring Data JPA
- MySQL 8

### 🎨 Front-end
- React JS
- Vite
- Axios

---

## 🏗 Architecture du projet

Le projet est divisé en deux parties :

- **ebank-backend**  
  API REST sécurisée avec Spring Security et JWT

- **ebank-frontend**  
  Application React consommant l’API REST via Axios

📡 La communication entre le Front-end et le Back-end se fait via des services REST sécurisés par token JWT.

---

## 🔐 Authentification & Sécurité

- Connexion par login et mot de passe
- Génération d’un token JWT valide **1 heure**
- Stockage du token côté Front-end
- Contrôle d’accès selon le rôle de l’utilisateur
- Mots de passe **cryptés** en base de données
- Accès refusé aux fonctionnalités non autorisées

---

## 👤 Profils utilisateurs

### 👨‍💼 AGENT_GUICHET
- Ajouter un nouveau client
- Créer un compte bancaire
- Accéder au tableau de bord agent
- Changer le mot de passe
- Se déconnecter

### 👨‍💻 CLIENT
- Consulter le tableau de bord
- Effectuer un virement bancaire
- Changer le mot de passe
- Se déconnecter

---

## 🔑 Comptes de test (connexion à l’application)

### 🧑 Client
- **Email :** `ali@test.com`
- **Mot de passe :** (fourni en base de données)

Fonctionnalités accessibles :
- Tableau de bord client
- Virement bancaire
- Changement du mot de passe
- Déconnexion

---

### 🧑‍💼 Agent guichet
- **Email :** `agent@gmail.com`
- **Mot de passe :** (fourni en base de données)

Fonctionnalités accessibles :
- Ajout d’un nouveau client
- Création d’un compte bancaire
- Tableau de bord agent
- Changement du mot de passe
- Déconnexion

---

## ▶️ Lancement du projet

### 🔙 Back-end
```bash
cd ebank-backend
mvn spring-boot:run

### 🔙 Front-end

cd ebank-frontend/ebank-frontend
npm install
npm run dev
