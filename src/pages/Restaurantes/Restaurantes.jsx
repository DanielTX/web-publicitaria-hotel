import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import restaurantesData from '../../data/restaurantesData';
import ContactModal from '../../components/ContactModal/ContactModal';
import RestaurantModal from '../../components/RestaurantModal/RestaurantModal';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './Restaurantes.css';

const Restaurantes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [isRestModalOpen, setIsRestModalOpen] = useState(false);
  const params = useParams();
  const navigate = useNavigate();

  const handleReserve = (rest) => {
    setSelected(rest);
    setIsRestModalOpen(true);
  };

  const filtered = useMemo(() => {
    const region = params?.slug;
    if (!region) return restaurantesData;
    return restaurantesData.filter(r => (r.region || '').toLowerCase() === region.toLowerCase());
  }, [params]);

  const clearFilter = () => navigate('/restaurantes');

  return (
    <div className="home">
      <Header />
      <section className="page page-restaurantes">
        <div className="page-container">
          <div className="page-header">
            <h1>Restaurantes disponibles para reservar</h1>
            <p>Selecciona tu restaurante y envíanos tu solicitud de reserva.</p>
            {params?.slug && (
              <div style={{marginTop: '0.75rem'}}>
                <span style={{color:'#c41e3a', fontWeight:600, marginRight:'0.75rem'}}>Filtro activo:</span>
                <span style={{textTransform:'capitalize'}}>{params.slug.replace('-', ' ')}</span>
                <button onClick={clearFilter} style={{marginLeft:'1rem', border:'1px solid #c41e3a', background:'transparent', color:'#c41e3a', padding:'0.25rem 0.5rem', borderRadius:6, cursor:'pointer'}}>Quitar filtro</button>
              </div>
            )}
          </div>

          <div className="card-grid">
            {filtered.map((r) => (
              <div key={r.id} className="card">
                <div className="card-image">
                  <img src={r.imageUrl} alt={r.name} loading="lazy" />
                  <div className="card-ribbon"><span className="ribbon-badge">{(r.region || r.city)}</span></div>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{r.name}</h3>
                  <p className="card-text">{r.cuisine} - {r.city}</p>
                  <ul className="card-features">
                    <li>✓ Reserva de mesa</li>
                    <li>✓ Cocina local</li>
                    <li>✓ Ambiente familiar</li>
                  </ul>
                  <button className="card-button" onClick={() => handleReserve(r)}>Reservar</button>
                </div>
                <div className="card-footer-strip">
                  <span>Promos especiales fines de semana</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <RestaurantModal 
          isOpen={isRestModalOpen}
          onClose={() => setIsRestModalOpen(false)}
          restaurant={selected}
        />
      </section>
      <Footer />
    </div>
  );
};

export default Restaurantes;


