
# Commerce en Ligne

[![Java](https://img.shields.io/badge/Java-17-blue.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.1.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

# Description

Projet scolaire de développement d'une application de gestion commerciale complète. L'application permet de gérer des produits, des achats et des ventes avec une interface utilisateur moderne et réactive.

# Fonctionnalités

- **Gestion des produits** : CRUD complet (Créer, Lire, Modifier, Supprimer)
- **Gestion des achats** : Enregistrement des achats avec mise à jour automatique du stock
- **Gestion des ventes** : Enregistrement des ventes avec validation du stock disponible
- **Interface moderne** : Design responsive avec Bootstrap
- **Base de données H2** : Pour le développement et les tests

# Technologies utilisées

# Backend
- **Java 17**
- **Spring Boot 3.1.5**
- **Spring Data JPA** - Persistance des données
- **H2 Database** - Base de données en mémoire
- **Lombok** - Réduction du code boilerplate
- **MapStruct** - Mapping entre entités et DTOs
- **Maven** - Gestion de dépendances

# Frontend
- **React 18** - Bibliothèque UI
- **Vite** - Build tool et serveur de développement
- **Axios** - Client HTTP pour les appels API
- **Bootstrap** - Framework CSS
- **React Bootstrap** - Composants Bootstrap pour React

# Installation et démarrage

# Prérequis
- **Java 17**
- **Node.js 20.20.1**
- **Maven**

# Backend (Spring Boot)

Le backend démarre sur `http://localhost:8080`

# Frontend (React)

Le frontend démarre sur `http://localhost:5173`

# API Endpoints

 Méthode       URL             Description 
 `GET`  `/api/produits`  Récupérer tous les produits 
 `GET`  `/api/produits/{id}`  Récupérer un produit par ID 
 `GET`  `/api/produits/ref/{ref}`  Récupérer un produit par référence 
 `POST`  `/api/produits`  Créer un nouveau produit 
 `PUT`  `/api/produits/{id}`  Modifier un produit 
 `DELETE`  `/api/produits/{id}`  Supprimer un produit 
 `GET`  `/api/achats`  Récupérer tous les achats 
 `POST` `/api/achats`  Enregistrer un achat 
 `GET`  `/api/ventes`  Récupérer toutes les ventes 
 `POST`  `/api/ventes`  Enregistrer une vente 

# Déploiement

# Générer le JAR du backend
```bash
cd backend
./mvnw clean package
java -jar target/company-0.0.1-SNAPSHOT.jar
```

# Build du frontend
```bash
cd frontend
npm run build
# Les fichiers statiques sont générés dans dist/
```

# Contribution

Ce projet est réalisé dans le cadre d'un projet scolaire. Les contributions ne sont pas attendues.

# Auteur

**Jean-Leon Kabobi**
- GitHub : [@jean-leonkabobi](https://github.com/jean-leonkabobi)
- Gmail : jeanleon.kabobi@gmail.com

# Remerciements

- À mon professeur pour les recommandations du projet
- À la communauté Spring Boot et React pour leur documentation
  
# Jean-Leon KABOBI
