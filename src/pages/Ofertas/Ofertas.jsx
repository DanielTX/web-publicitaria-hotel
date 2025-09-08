import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import offersData from '../../data/offersData';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import OfferModal from '../../components/OfferModal/OfferModal';
import './Ofertas.css';

const Ofertas = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mejoresOfertas = useMemo(() => [...offersData]
    .sort((a,b) => (a.discountedPrice/a.originalPrice) - (b.discountedPrice/b.originalPrice))
    .slice(0, 6), []);

  const filtered = useMemo(() => {
    const slug = params?.slug;
    if (!slug) return mejoresOfertas;
    // Permite filtrar por título que contenga el slug o por una futura propiedad 'region'
    const lower = slug.toLowerCase();
    return mejoresOfertas.filter(o =>
      (o.title || '').toLowerCase().includes(lower)
    );
  }, [params, mejoresOfertas]);

  const clearFilter = () => navigate('/ofertas');

  const handleViewOffer = (offer) => {
    setSelectedOffer(offer);
    setIsModalOpen(true);
  };

  return (
    <div className="home">
      <Header />
      <section className="page page-ofertas">
        <div className="page-container">
          <div className="page-header">
            <h1>Mejores Ofertas</h1>
            <p>Seleccionamos para ti las promociones con mayor descuento.</p>
            {params?.slug && (
              <div style={{marginTop: '0.75rem'}}>
                <span style={{color:'#c41e3a', fontWeight:600, marginRight:'0.75rem'}}>Filtro activo:</span>
                <span style={{textTransform:'capitalize'}}>{params.slug.replace('-', ' ')}</span>
                <button onClick={clearFilter} style={{marginLeft:'1rem', border:'1px solid #c41e3a', background:'transparent', color:'#c41e3a', padding:'0.25rem 0.5rem', borderRadius:6, cursor:'pointer'}}>Quitar filtro</button>
              </div>
            )}
          </div>

          <div className="offers-grid">
            {filtered.map(offer => (
              <div key={offer.id} className="offer-card">
                <div className="offer-image-container">
                  <img src={offer.imageUrl} alt={offer.title} className="offer-image" loading="lazy" />
                  <div className="offer-badge">-{offer.discount}</div>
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
              </div>
            ))}
          </div>
        </div>
        <OfferModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          offer={selectedOffer}
        />
      </section>
      <Footer />
    </div>
  );
};

export default Ofertas;


