import React, { useState, useEffect } from 'react';
import { achatService } from '../services/achatService';

const AchatList = ({ refreshTrigger }) => {
  const [achats, setAchats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    chargerAchats();
  }, [refreshTrigger]);

  const chargerAchats = async () => {
    try {
      setLoading(true);
      const data = await achatService.getAll();
      setAchats(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des achats');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cet achat ?')) {
      try {
        await achatService.delete(id);
        chargerAchats();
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
    <div className="achat-list">
      <h2>Liste des Achats</h2>
      {achats.length === 0 ? (
        <p>Aucun achat trouvé</p>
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
            {achats.map(achat => (
              <tr key={achat.id}>
                <td>{achat.id}</td>
                <td>{formatDate(achat.dateP)}</td>
                <td>{achat.product?.name} ({achat.product?.ref})</td>
                <td>{achat.quantity}</td>
                <td>
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(achat.id)}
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

export default AchatList;