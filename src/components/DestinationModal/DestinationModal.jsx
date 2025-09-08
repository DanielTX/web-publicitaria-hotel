import React, { useState } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaCreditCard } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './DestinationModal.css';

const DestinationModal = ({ isOpen, onClose, destination }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(2);
  // Pago
  const [isPaymentStep, setIsPaymentStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('yape');
  const [paymentData, setPaymentData] = useState({ phone: '', cardName: '', cardNumber: '', cardExpiry: '', cardCvv: '' });
  const [isPayAlertOpen, setIsPayAlertOpen] = useState(false);

  if (!destination) return null;

  const handleCalendarClick = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    setSelectedDate(dateString);
  };

  const handleReservation = () => {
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
    <Modal isOpen={isOpen} onClose={onClose} title={isPaymentStep ? 'Pago de tu reserva' : destination.title}>
      <div className="destination-modal-content">
        {!isPaymentStep && (
          <>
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
              <button className="reservation-button" onClick={handleReservation} disabled={!selectedDate}>
                <FaCreditCard />
                Continuar a pago
              </button>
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

export default DestinationModal;


