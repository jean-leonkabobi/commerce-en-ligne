import api from './api';

export const achatService = {
  // Récupérer tous les achats
  getAll: async () => {
    try {
      const response = await api.get('/achats');
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des achats:', error);
      throw error;
    }
  },

  // Récupérer un achat par ID
  getById: async (id) => {
    try {
      const response = await api.get(`/achats/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de l'achat ${id}:`, error);
      throw error;
    }
  },

  // Récupérer les achats par produit
  getByProduct: async (productId) => {
    try {
      const response = await api.get(`/achats/produit/${productId}`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération des achats du produit ${productId}:`, error);
      throw error;
    }
  },

  // Récupérer les achats par période
  getByPeriode: async (startDate, endDate) => {
    try {
      const response = await api.get(`/achats/periode`, {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des achats par période:', error);
      throw error;
    }
  },

  // Créer un nouvel achat
  create: async (achatData) => {
    try {
      const response = await api.post('/achats', achatData);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la création de l\'achat:', error);
      throw error;
    }
  },

  // Supprimer un achat
  delete: async (id) => {
    try {
      await api.delete(`/achats/${id}`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'achat ${id}:`, error);
      throw error;
    }
  }
};