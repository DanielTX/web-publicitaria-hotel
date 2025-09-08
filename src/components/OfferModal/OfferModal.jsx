import React, { useState } from 'react';
import { FaCalendarAlt, FaCreditCard, FaMapMarkerAlt, FaClock, FaUsers } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './OfferModal.css';

const OfferModal = ({ isOpen, onClose, offer }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(2);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  if (!offer) return null;

  const handleReservation = () => {
    setSuccessMsg(`¡Reserva confirmada! ${guests} huésped(es) para ${offer.title} el ${selectedDate}.`);
    setIsSuccessOpen(true);
  };

  const handleCalendarClick = () => {
    // Aquí se implementaría un calendario más avanzado
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    setSelectedDate(dateString);
  };

  const discountPercentage = Math.round(((offer.originalPrice - offer.discountedPrice) / offer.originalPrice) * 100);

  return (
    <>
    <Modal isOpen={isOpen} onClose={onClose} title={offer.title}>
      <div className="offer-modal-content">
        {/* Imagen de la oferta */}
        <div className="offer-image-container">
          <img 
            src={offer.imageUrl} 
            alt={offer.title}
            className="offer-modal-image"
          />
          <div className="offer-discount-badge">
            {discountPercentage}% OFF
          </div>
        </div>

        {/* Información de precios */}
        <div className="offer-pricing">
          <div className="price-comparison">
            <div className="original-price">
              <span className="price-label">Precio Original:</span>
              <span className="price-value">S/ {offer.originalPrice}</span>
            </div>
            <div className="discounted-price">
              <span className="price-label">Precio con Descuento:</span>
              <span className="price-value highlight">S/ {offer.discountedPrice}</span>
            </div>
            <div className="savings">
              <span className="savings-label">Ahorras:</span>
              <span className="savings-value">S/ {offer.originalPrice - offer.discountedPrice}</span>
            </div>
          </div>
        </div>

        {/* Detalles de la oferta */}
        <div className="offer-details">
          <h3>Detalles de la Oferta</h3>
          <div className="detail-item">
            <FaMapMarkerAlt className="detail-icon" />
            <span>Ubicación: {offer.location || 'Destino Especial'}</span>
          </div>
          <div className="detail-item">
            <FaClock className="detail-icon" />
            <span>Duración: {offer.duration || '3 días / 2 noches'}</span>
          </div>
          <div className="detail-item">
            <FaUsers className="detail-icon" />
            <span>Incluye: {offer.includes || 'Desayuno, WiFi, Piscina'}</span>
          </div>
        </div>

        {/* Selector de fechas */}
        <div className="date-selection">
          <h3>Seleccionar Fecha</h3>
          <div className="date-input-container">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="date-input"
              min={new Date().toISOString().split('T')[0]}
            />
            <button 
              className="calendar-button"
              onClick={handleCalendarClick}
            >
              <FaCalendarAlt />
              Abrir Calendario
            </button>
          </div>
        </div>

        {/* Selector de huéspedes */}
        <div className="guests-selection">
          <h3>Número de Huéspedes</h3>
          <div className="guests-input-container">
            <button 
              className="guests-button"
              onClick={() => setGuests(Math.max(1, guests - 1))}
            >
              -
            </button>
            <span className="guests-count">{guests}</span>
            <button 
              className="guests-button"
              onClick={() => setGuests(Math.min(8, guests + 1))}
            >
              +
            </button>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="modal-actions">
          <button 
            className="reservation-button"
            onClick={handleReservation}
            disabled={!selectedDate}
          >
            <FaCreditCard />
            Realizar Reserva
          </button>
          <button 
            className="close-button"
            onClick={onClose}
          >
            Cerrar
          </button>
        </div>
      </div>
    </Modal>
    <Modal isOpen={isSuccessOpen} onClose={() => { setIsSuccessOpen(false); onClose(); }} title="Reserva realizada">
      <p style={{margin:0}}>{successMsg}</p>
    </Modal>
    </>
  );
};

export default OfferModal;

