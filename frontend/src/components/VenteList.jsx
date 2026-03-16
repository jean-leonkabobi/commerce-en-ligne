import React, { useState, useEffect } from 'react';
import { venteService } from '../services/venteService';

const VenteList = ({ refreshTrigger }) => {
  const [ventes, setVentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    chargerVentes();
  }, [refreshTrigger]);

  const chargerVentes = async () => {
    try {
      setLoading(true);
      const data = await venteService.getAll();
      setVentes(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des ventes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette vente ?')) {
      try {
        await venteService.delete(id);
        chargerVentes();
      } catch (err) {
        alert('Erreur lors de la suppression');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="vente-list">
      <h2>Liste des Ventes</h2>
      {ventes.length === 0 ? (
        <p>Aucune vente trouvée</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Produit</th>
              <th>Quantité</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {ventes.map(vente => (
              <tr key={vente.id}>
                <td>{vente.id}</td>
                <td>{formatDate(vente.dateP)}</td>
                <td>{vente.product?.name} ({vente.product?.ref})</td>
                <td>{vente.quantity}</td>
                <td>
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(vente.id)}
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

export default VenteList;