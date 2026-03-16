import React, { useState, useEffect } from 'react';
import { produitService } from '../services/produitService';

const ProduitList = ({ onEdit, refreshTrigger }) => {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    chargerProduits();
  }, [refreshTrigger]);

  const chargerProduits = async () => {
    try {
      setLoading(true);
      const data = await produitService.getAll();
      console.log('Produits reçus:', data); // Pour debug
      setProduits(data);
      setError(null);
    } catch (err) {
      console.error('Erreur complète:', err);
      setError('Erreur lors du chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce produit ?')) {
      try {
        await produitService.delete(id);
        chargerProduits();
      } catch (err) {
        alert('Erreur lors de la suppression');
      }
    }
  };

  if (loading) return <div className="text-center p-4">Chargement...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
  <div className="produit-list p-3">
    <h2>Liste des Produits ({produits.length})</h2>
    {produits.length === 0 ? (
      <p>Aucun produit trouvé</p>
    ) : (
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Référence</th>
            <th>Nom</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {produits.map(produit => (
            <tr key={produit.id}>
              <td>{produit.id}</td>
              <td>{produit.ref}</td>
              <td>{produit.name}</td>
              <td>{produit.stock}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => onEdit(produit)}
                >
                  Modifier
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(produit.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);
};

export default ProduitList;