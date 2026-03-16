import React, { useState, useEffect } from 'react';
import { venteService } from '../services/venteService';
import { produitService } from '../services/produitService';

const VenteForm = ({ onSave }) => {
  const [formData, setFormData] = useState({
    dateP: new Date().toISOString().split('T')[0],
    quantity: 0,
    product: { ref: '' }
  });
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    chargerProduits();
  }, []);

  const chargerProduits = async () => {
    try {
      const data = await produitService.getAll();
      setProduits(data);
    } catch (err) {
      console.error('Erreur chargement produits:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'productRef') {
      setFormData(prev => ({
        ...prev,
        product: { ref: value }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'quantity' ? parseFloat(value) || 0 : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await venteService.create(formData);
      alert('Vente enregistrée avec succès !');
      setFormData({
        dateP: new Date().toISOString().split('T')[0],
        quantity: 0,
        product: { ref: '' }
      });
      onSave?.();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vente-form card p-3">
      <h3>Nouvelle Vente</h3>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Date</label>
          <input
            type="date"
            className="form-control"
            name="dateP"
            value={formData.dateP}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Produit</label>
          <select
            className="form-control"
            name="productRef"
            value={formData.product.ref}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionner un produit</option>
            {produits.map(p => (
              <option key={p.id} value={p.ref}>
                {p.name} (Stock: {p.stock})
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Quantité</label>
          <input
            type="number"
            className="form-control"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-warning"
          disabled={loading}
        >
          {loading ? 'Enregistrement...' : 'Enregistrer la vente'}
        </button>
      </form>
    </div>
  );
};

export default VenteForm;