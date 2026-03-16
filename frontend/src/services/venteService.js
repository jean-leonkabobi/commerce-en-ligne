import api from './api';

export const venteService = {
  // Récupérer toutes les ventes
  getAll: async () => {
    try {
      const response = await api.get('/ventes');
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des ventes:', error);
      throw error;
    }
  },

  // Récupérer une vente par ID
  getById: async (id) => {
    try {
      const response = await api.get(`/ventes/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la vente ${id}:`, error);
      throw error;
    }
  },

  // Récupérer les ventes par produit
  getByProduct: async (productId) => {
    try {
      const response = await api.get(`/ventes/produit/${productId}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération des ventes du produit ${productId}:`, error);
      throw error;
    }
  },

  // Récupérer les ventes par période
  getByPeriode: async (startDate, endDate) => {
    try {
      const response = await api.get(`/ventes/periode`, {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des ventes par période:', error);
      throw error;
    }
  },

  // Créer une nouvelle vente
  create: async (venteData) => {
    try {
      const response = await api.post('/ventes', venteData);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la création de la vente:', error);
      throw error;
    }
  },

  // Supprimer une vente
  delete: async (id) => {
    try {
      await api.delete(`/ventes/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de la vente ${id}:`, error);
      throw error;
    }
  }
};