import axios from 'axios';

// Création d'une instance axios avec configuration de base
const api = axios.create({
  baseURL: 'http://localhost:8080/api',  // Utilise le proxy configuré dans vite.config.js
  timeout: 10000,    // Timeout de 10 secondes
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour les requêtes (avant envoi)
api.interceptors.request.use(
  (config) => {
    // Tu pourras ajouter ici le token d'authentification plus tard
    console.log(`[API Request] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses (après réception)
api.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    // Gestion centralisée des erreurs
    if (error.response) {
      // Le serveur a répondu avec un code d'erreur
      console.error('[API Error]', {
        status: error.response.status,
        data: error.response.data,
        url: error.config.url
      });

      // Gestion des erreurs par code HTTP
      switch (error.response.status) {
        case 400:
          console.error('Requête invalide');
          break;
        case 401:
          console.error('Non authentifié');
          // Rediriger vers login plus tard
          break;
        case 403:
          console.error('Accès interdit');
          break;
        case 404:
          console.error('Ressource non trouvée');
          break;
        case 500:
          console.error('Erreur serveur');
          break;
        default:
          console.error('Erreur inconnue');
      }
    } else if (error.request) {
      // La requête a été faite mais pas de réponse
      console.error('[Network Error]', 'Pas de réponse du serveur');
    } else {
      // Erreur lors de la configuration de la requête
      console.error('[Request Error]', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;