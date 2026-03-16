import React, { useState } from 'react';
import ProduitList from './components/ProduitList';
import ProduitForm from './components/ProduitForm';
import AchatList from './components/AchatList';
import AchatForm from './components/AchatForm';
import VenteList from './components/VenteList';
import VenteForm from './components/VenteForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [activeTab, setActiveTab] = useState('produits');
  const [editingProduit, setEditingProduit] = useState(null);
  const [refreshProduits, setRefreshProduits] = useState(0);
  const [refreshAchats, setRefreshAchats] = useState(0);
  const [refreshVentes, setRefreshVentes] = useState(0);
  const [showProduitForm, setShowProduitForm] = useState(false);

  const handleEditProduit = (produit) => {
    setEditingProduit(produit);
    setShowProduitForm(true);
  };

  const handleSaveProduit = () => {
    setEditingProduit(null);
    setShowProduitForm(false);
    setRefreshProduits(prev => prev + 1);
  };

  const handleCancelProduit = () => {
    setEditingProduit(null);
    setShowProduitForm(false);
  };

  const handleSaveAchat = () => {
    setRefreshAchats(prev => prev + 1);
  };

  const handleSaveVente = () => {
    setRefreshVentes(prev => prev + 1);
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gestion Commerciale</h1>
      
      {/* Onglets de navigation */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'produits' ? 'active' : ''}`}
            onClick={() => setActiveTab('produits')}
          >
            Produits
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'achats' ? 'active' : ''}`}
            onClick={() => setActiveTab('achats')}
          >
            Achats
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'ventes' ? 'active' : ''}`}
            onClick={() => setActiveTab('ventes')}
          >
            Ventes
          </button>
        </li>
      </ul>

      {/* Contenu des onglets */}
      <div className="tab-content">
        {activeTab === 'produits' && (
          <div className="row">
            <div className="col-md-4">
              {!showProduitForm ? (
                <button
                  className="btn btn-success mb-3"
                  onClick={() => setShowProduitForm(true)}
                >
                  + Nouveau Produit
                </button>
              ) : (
                <ProduitForm
                  produit={editingProduit}
                  onSave={handleSaveProduit}
                  onCancel={handleCancelProduit}
                />
              )}
            </div>
            <div className="col-md-8">
              <ProduitList
                onEdit={handleEditProduit}
                refreshTrigger={refreshProduits}
              />
            </div>
          </div>
        )}

        {activeTab === 'achats' && (
          <div className="row">
            <div className="col-md-4">
              <AchatForm onSave={handleSaveAchat} />
            </div>
            <div className="col-md-8">
              <AchatList refreshTrigger={refreshAchats} />
            </div>
          </div>
        )}

        {activeTab === 'ventes' && (
          <div className="row">
            <div className="col-md-4">
              <VenteForm onSave={handleSaveVente} />
            </div>
            <div className="col-md-8">
              <VenteList refreshTrigger={refreshVentes} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;