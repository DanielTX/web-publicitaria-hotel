import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaUsers, FaMapMarkerAlt, FaCheck } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './RestaurantModal.css';

const RestaurantModal = ({ isOpen, onClose, restaurant }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!restaurant) return null;

  const handleQuickDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setSelectedDate(tomorrow.toISOString().split('T')[0]);
  };

  const handleReserve = () => {
    setSuccessMsg(`¡Reserva confirmada! ${guests} persona(s) para ${restaurant.name} (${restaurant.city}) el ${selectedDate} a las ${selectedTime}.`);
    setIsSuccessOpen(true);
  };

  return (
    <>
    <Modal isOpen={isOpen} onClose={onClose} title={`Reserva en ${restaurant.name}`}>
      <div className="rest-modal-content">
        <div className="rest-header">
          <FaMapMarkerAlt />
          <span>{restaurant.city} • {restaurant.cuisine}</span>
        </div>

        <div className="rest-grid">
          <div className="rest-field">
            <label>Fecha</label>
            <div className="date-input-container">
              <input type="date" className="date-input" value={selectedDate} onChange={(e)=>setSelectedDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
              <button className="calendar-button" onClick={handleQuickDate}><FaCalendarAlt /> Mañana</button>
            </div>
          </div>

          <div className="rest-field">
            <label>Hora</label>
            <div className="time-input-container">
              <FaClock />
              <select className="time-input" value={selectedTime} onChange={(e)=>setSelectedTime(e.target.value)}>
                {['12:00','13:00','14:00','19:00','20:00','21:00'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="rest-field">
            <label>Personas</label>
            <div className="guests-input-container">
              <button className="guests-button" onClick={()=>setGuests(Math.max(1, guests-1))}>-</button>
              <span className="guests-count">{guests}</span>
              <button className="guests-button" onClick={()=>setGuests(Math.min(12, guests+1))}>+</button>
            </div>
          </div>
        </div>

        <ul className="rest-benefits">
          <li><FaCheck /> Reserva sin pago previo</li>
          <li><FaCheck /> Confirmación inmediata por email</li>
          <li><FaCheck /> Cancelación flexible</li>
        </ul>

        <div className="modal-actions">
          <button className="reservation-button" onClick={handleReserve} disabled={!selectedDate}>Confirmar reserva</button>
          <button className="close-button" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </Modal>
    <Modal isOpen={isSuccessOpen} onClose={() => { setIsSuccessOpen(false); onClose(); }} title="Reserva realizada">
      <p style={{margin:0}}>{successMsg}</p>
    </Modal>
    </>
  );
};

export default RestaurantModal;


