import React, { useState, useEffect } from 'react';
import { produitService } from '../services/produitService';

const ProduitForm = ({ produit, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    ref: '',
    name: '',
    stock: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (produit) {
      setFormData({
        ref: produit.ref,
        name: produit.name,
        stock: produit.stock
      });
    }
  }, [produit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'stock' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (produit) {
        await produitService.update(produit.id, formData);
        alert('Produit modifié avec succès !');
      } else {
        await produitService.create(formData);
        alert('Produit ajouté avec succès !');
      }
      onSave(); // Notifie le parent pour rafraîchir la liste
      // Reset du formulaire
      setFormData({ ref: '', name: '', stock: 0 });
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="produit-form card p-3">
      <h3>{produit ? 'Modifier' : 'Ajouter'} un produit</h3>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Référence</label>
          <input
            type="text"
            className="form-control"
            name="ref"
            value={formData.ref}
            onChange={handleChange}
            disabled={!!produit} // Désactivé en mode modification
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input
            type="number"
            className="form-control"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="d-flex gap-2">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'En cours...' : (produit ? 'Modifier' : 'Ajouter')}
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProduitForm;