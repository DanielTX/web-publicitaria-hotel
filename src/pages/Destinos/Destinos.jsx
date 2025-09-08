import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import destinosData from '../../data/destinosData';
import ContactModal from '../../components/ContactModal/ContactModal';
import DestinationModal from '../../components/DestinationModal/DestinationModal';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './Destinos.css';

const Destinos = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [isDestModalOpen, setIsDestModalOpen] = useState(false);
  const params = useParams();
  const navigate = useNavigate();

  const handleReserve = (destino) => {
    setSelected(destino);
    setIsDestModalOpen(true);
  };

  const filteredDestinos = useMemo(() => {
    const region = params?.slug;
    if (!region) return destinosData;
    return destinosData.filter(d => (d.region || '').toLowerCase() === region.toLowerCase());
  }, [params]);

  const clearFilter = () => navigate('/destinos');

  return (
    <div className="home">
      <Header />
      <section className={`page page-destinos ${params?.slug ? 'filtered' : ''}`}>
        <div className="page-container">
          <div className="page-header">
            <h1>Destinos para tu próxima reserva</h1>
            <p>Elige un destino y envíanos tu consulta. Te ayudamos a reservar.</p>
            {params?.slug && (
              <div style={{marginTop: '0.75rem'}}>
                <span style={{color:'#c41e3a', fontWeight:600, marginRight:'0.75rem'}}>Filtro activo:</span>
                <span style={{textTransform:'capitalize'}}>{params.slug.replace('-', ' ')}</span>
                <button onClick={clearFilter} style={{marginLeft:'1rem', border:'1px solid #c41e3a', background:'transparent', color:'#c41e3a', padding:'0.25rem 0.5rem', borderRadius:6, cursor:'pointer'}}>Quitar filtro</button>
              </div>
            )}
          </div>

          <div className="card-grid">
            {filteredDestinos.map((d) => (
              <div key={d.id} className="card">
                <div className="card-image">
                  <img src={d.imageUrl} alt={d.title} loading="lazy" />
                  <div className="card-ribbon"><span className="ribbon-badge">{(d.region || 'Perú').replace('-', ' ')}</span></div>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{d.title}</h3>
                  <p className="card-text">{d.description}</p>
                  <ul className="card-features">
                    <li>✓ Reserva flexible</li>
                    <li>✓ Paga en el hotel</li>
                    <li>✓ Desayuno incluido</li>
                  </ul>
                  <button className="card-button" onClick={() => handleReserve(d)}>Reservar</button>
                </div>
                <div className="card-footer-strip">
                  <span>Atención 24/7 y mejores tarifas</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <DestinationModal 
          isOpen={isDestModalOpen}
          onClose={() => setIsDestModalOpen(false)}
          destination={selected}
        />
      </section>
      <Footer />
    </div>
  );
};

export default Destinos;


