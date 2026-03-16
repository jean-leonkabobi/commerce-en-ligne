import api from './api';

export const produitService = {
  // Récupérer tous les produits
  getAll: async () => {
    try {
      const response = await api.get('/produits');
      console.log('API Response:', response.data); // Pour debug
      return response.data; // C'est DÉJÀ un tableau !
    } catch (error) {
      console.error('Erreur lors de la récupération des produits:', error);
      throw error;
    }
  },

  // Récupérer un produit par ID
  getById: async (id) => {
    try {
      const response = await api.get(`/produits/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération du produit ${id}:`, error);
      throw error;
    }
  },

  // Récupérer un produit par référence
  getByRef: async (ref) => {
    try {
      const response = await api.get(`/produits/ref/${ref}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération du produit avec réf ${ref}:`, error);
      throw error;
    }
  },

  // Créer un produit
  create: async (produitData) => {
    try {
      const response = await api.post('/produits', produitData);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la création:', error);
      throw error;
    }
  },

  // Mettre à jour un produit
  update: async (id, produitData) => {
    try {
      const response = await api.put(`/produits/${id}`, produitData);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour:`, error);
      throw error;
    }
  },

  // Supprimer un produit
  delete: async (id) => {
    try {
      await api.delete(`/produits/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression:`, error);
      throw error;
    }
  }
};