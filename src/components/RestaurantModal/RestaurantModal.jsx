import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './RestaurantModal.css';

const RestaurantModal = ({ isOpen, onClose, restaurant }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  // Pago
  const [isPaymentStep, setIsPaymentStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('yape');
  const [paymentData, setPaymentData] = useState({ phone: '', cardName: '', cardNumber: '', cardExpiry: '', cardCvv: '' });
  const [isPayAlertOpen, setIsPayAlertOpen] = useState(false);

  if (!restaurant) return null;

  const handleQuickDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setSelectedDate(tomorrow.toISOString().split('T')[0]);
  };

  const handleReserve = () => {
    setIsPaymentStep(true);
  };

  const handlePayNow = () => {
    if (paymentMethod === 'tarjeta') {
      const { cardName, cardNumber, cardExpiry, cardCvv } = paymentData;
      if (!cardName || !cardNumber || !cardExpiry || !cardCvv) return;
    } else {
      if (!paymentData.phone) return;
    }
    setIsPayAlertOpen(true);
  };

  return (
    <>
    <Modal isOpen={isOpen} onClose={onClose} title={isPaymentStep ? 'Pago de tu reserva' : `Reserva en ${restaurant.name}`}>
      <div className="rest-modal-content">
        {!isPaymentStep && (
          <>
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
              <li>Reserva sin pago previo</li>
              <li>Confirmación inmediata por email</li>
              <li>Cancelación flexible</li>
            </ul>
          </>
        )}

        {isPaymentStep && (
          <div className="payment-section">
            <h3>Selecciona tu método de pago</h3>
            <div className="payment-methods">
              <button className={`payment-method-btn ${paymentMethod === 'yape' ? 'active' : ''}`} onClick={() => setPaymentMethod('yape')}>Yape</button>
              <button className={`payment-method-btn ${paymentMethod === 'plin' ? 'active' : ''}`} onClick={() => setPaymentMethod('plin')}>Plin</button>
              <button className={`payment-method-btn ${paymentMethod === 'tarjeta' ? 'active' : ''}`} onClick={() => setPaymentMethod('tarjeta')}>Tarjeta</button>
            </div>

            {paymentMethod !== 'tarjeta' && (
              <div className="payment-form">
                <label className="payment-label">Número de celular asociado</label>
                <input type="tel" className="payment-input" placeholder="9XXXXXXXX" value={paymentData.phone} onChange={(e)=>setPaymentData(prev=>({ ...prev, phone: e.target.value }))} />
                <div className="qr-mock">
                  <div className="qr-box" />
                  <div className="qr-text">Escanea el código en tu app ({paymentMethod})</div>
                </div>
              </div>
            )}

            {paymentMethod === 'tarjeta' && (
              <div className="payment-form grid-2">
                <div className="grid-col full">
                  <label className="payment-label">Nombre en la tarjeta</label>
                  <input className="payment-input" placeholder="Nombre y Apellido" value={paymentData.cardName} onChange={(e)=>setPaymentData(prev=>({ ...prev, cardName: e.target.value }))} />
                </div>
                <div className="grid-col full">
                  <label className="payment-label">Número de tarjeta</label>
                  <input inputMode="numeric" className="payment-input" placeholder="1234 5678 9012 3456" value={paymentData.cardNumber} onChange={(e)=>setPaymentData(prev=>({ ...prev, cardNumber: e.target.value }))} />
                </div>
                <div className="grid-col">
                  <label className="payment-label">Vencimiento</label>
                  <input className="payment-input" placeholder="MM/AA" value={paymentData.cardExpiry} onChange={(e)=>setPaymentData(prev=>({ ...prev, cardExpiry: e.target.value }))} />
                </div>
                <div className="grid-col">
                  <label className="payment-label">CVV</label>
                  <input inputMode="numeric" className="payment-input" placeholder="123" value={paymentData.cardCvv} onChange={(e)=>setPaymentData(prev=>({ ...prev, cardCvv: e.target.value }))} />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="modal-actions">
          {!isPaymentStep ? (
            <>
              <button className="reservation-button" onClick={handleReserve} disabled={!selectedDate}>Continuar a pago</button>
              <button className="close-button" onClick={onClose}>Cerrar</button>
            </>
          ) : (
            <>
              <button className="reservation-button pay-now" onClick={handlePayNow}>Pagar ahora</button>
              <button className="close-button" onClick={() => setIsPaymentStep(false)}>Volver</button>
            </>
          )}
        </div>
      </div>
    </Modal>

    <Modal isOpen={isPayAlertOpen} onClose={() => { setIsPayAlertOpen(false); onClose(); }} title="">
      <div className="simple-success-alert">
        <div className="simple-success-icon">✓</div>
        <p className="simple-success-text">¡Pago exitoso!</p>
        <button className="simple-success-ok" onClick={() => { setIsPayAlertOpen(false); onClose(); }}>OK</button>
      </div>
    </Modal>
    </>
  );
};

export default RestaurantModal;


