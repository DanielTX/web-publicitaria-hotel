import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import offersData from '../../data/offersData';
import OfferModal from '../OfferModal/OfferModal';
import './Offers.css';
import '../../styles/shared-cards.css';

const Offers = () => {
  // Usar los datos importados del archivo offersData.js
  const offers = offersData;
  
  // Estado para el modal
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const titleToLocation = (title) => {
    const map = ['Cusco','Ayacucho','Paracas','Tumbes','Chincha','Puerto Maldonado','Lima','Arequipa','Trujillo','Ica','Amazon','Puno'];
    const lower = title.toLowerCase();
    const hit = map.find(k => lower.includes(k.toLowerCase()));
    return hit || 'Perú';
  };

  // Función para manejar el clic en "Ver oferta"
  const handleViewOffer = (offer) => {
    setSelectedOffer(offer);
    setIsModalOpen(true);
  };

  // Función para cerrar el modal
  const closeModal = () => {
    setSelectedOffer(null);
    setIsModalOpen(false);
  };

  return (
    <section className="offers">
      <div className="offers-container">
        <div className="offers-header">
          <h2 className="offers-title">Ofertas Exclusivas</h2>
          <p className="offers-subtitle">
            Descubre los destinos más fascinantes de Perú con nuestras ofertas especiales
          </p>
        </div>
        
        <div className="offers-grid">
          {offers.map(offer => (
            <div key={offer.id} className="offer-card">
              <div className="offer-image-container">
                <img 
                  src={offer.imageUrl} 
                  alt={`Imagen de ${offer.title} - Oferta de viaje a Perú`} 
                  className="offer-image"
                  loading="lazy"
                />
                <div className="ribbon">
                  <span className="ribbon-badge">{titleToLocation(offer.title)}</span>
                </div>
                <div className="offer-badge">
                  -{offer.discount}
                </div>
              </div>
              
              <div className="offer-content">
                <h3 className="offer-title">{offer.title}</h3>
                
                <div className="offer-prices">
                  <span className="original-price">${offer.originalPrice}</span>
                  <span className="discount-price">${offer.discountedPrice}</span>
                  <span className="price-per-person">por persona</span>
                </div>

                <ul className="offer-features">
                  <li>✓ Paga en hotel</li>
                  <li>✓ Cancelación flexible</li>
                  <li>✓ Desayuno incluido</li>
                </ul>
                
                <button 
                  className="offer-btn"
                  onClick={() => handleViewOffer(offer)}
                >
                  Ver oferta
                </button>
              </div>
              <div className="offer-footer-strip">
                <span>+5% de Dscto. para socios</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="offers-footer">
          <button 
            className="view-all-btn"
            onClick={() => navigate('/ofertas')}
          >
            Ver todas las ofertas
          </button>
        </div>
      </div>
      
      {/* Modal de oferta */}
      <OfferModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        offer={selectedOffer}
      />
    </section>
  );
};

export default Offers;
