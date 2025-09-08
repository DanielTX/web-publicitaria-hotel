import React, { useState, useEffect } from 'react';
import { FaPlane, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero">
      {/* Imagen de fondo con efecto parallax */}
      <div 
        className="hero-background"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`
        }}
      >
        <div className="hero-overlay"></div>
      </div>
      
      {/* Elemento decorativo de avión con efecto parallax */}
      <div 
        className="travel-element"
        style={{
          transform: `translateY(${scrollY * -0.3}px)`
        }}
      >
        <FaPlane className="plane-icon" />
      </div>
      
      {/* Contenido principal */}
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Viaja a Terruño Hotel
          </h1>
          <p className="hero-subtitle">
            Descubre destinos únicos en Perú y vive experiencias auténticas 
            en nuestros hoteles y resorts de lujo
          </p>
        </div>
        
        {/* Botón CTA */}
        <div className="hero-actions">
          <button 
            className="hero-cta"
            onClick={() => {
              const offersSection = document.querySelector('.offers');
              if (offersSection) {
                offersSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Descubre nuestras ofertas
          </button>
        </div>
        
        {/* Elementos decorativos adicionales */}
        <div className="hero-decorations">
          <div className="decoration-item">
            <FaMapMarkerAlt className="decoration-icon" />
            <span>Destinos únicos</span>
          </div>
          <div className="decoration-item">
            <FaCalendarAlt className="decoration-icon" />
            <span>Reserva flexible</span>
          </div>
        </div>
      </div>
      
      {/* Indicador de scroll */}
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;
