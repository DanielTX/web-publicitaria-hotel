import React, { useState } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaUsers, FaCreditCard } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './DestinationModal.css';

const DestinationModal = ({ isOpen, onClose, destination }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(2);

  if (!destination) return null;

  const handleCalendarClick = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    setSelectedDate(dateString);
  };

  const handleReservation = () => {
    alert(`Solicitud de reserva para ${destination.title} el ${selectedDate} para ${guests} huéspedes`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={destination.title}>
      <div className="destination-modal-content">
        <div className="dest-image-container">
          <img src={destination.imageUrl} alt={destination.title} className="dest-modal-image" />
        </div>

        <div className="dest-details">
          <h3>Detalles del destino</h3>
          <div className="detail-item">
            <FaMapMarkerAlt className="detail-icon" />
            <span>Región: {(destination.region || destination.title || 'Destino')}</span>
          </div>
          <div className="detail-item">
            <FaClock className="detail-icon" />
            <span>Estadía sugerida: 3 días / 2 noches</span>
          </div>
        </div>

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
            <button className="calendar-button" onClick={handleCalendarClick}>
              <FaCalendarAlt />
              Abrir Calendario
            </button>
          </div>
        </div>

        <div className="guests-selection">
          <h3>Número de Huéspedes</h3>
          <div className="guests-input-container">
            <button className="guests-button" onClick={() => setGuests(Math.max(1, guests - 1))}>-</button>
            <span className="guests-count">{guests}</span>
            <button className="guests-button" onClick={() => setGuests(Math.min(8, guests + 1))}>+</button>
          </div>
        </div>

        <div className="modal-actions">
          <button className="reservation-button" onClick={handleReservation} disabled={!selectedDate}>
            <FaCreditCard />
            Solicitar Reserva
          </button>
          <button className="close-button" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </Modal>
  );
};

export default DestinationModal;


