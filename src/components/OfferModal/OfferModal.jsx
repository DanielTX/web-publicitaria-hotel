import React, { useState } from 'react';
import { FaCalendarAlt, FaCreditCard, FaMapMarkerAlt, FaClock, FaUsers } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './OfferModal.css';

const OfferModal = ({ isOpen, onClose, offer }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [guests, setGuests] = useState(2);
  // Paso de pago
  const [isPaymentStep, setIsPaymentStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('yape'); // 'yape' | 'plin' | 'tarjeta'
  const [paymentData, setPaymentData] = useState({ phone: '', cardName: '', cardNumber: '', cardExpiry: '', cardCvv: '' });
  // Alerta de pago sencilla
  const [isPayAlertOpen, setIsPayAlertOpen] = useState(false);
  if (!offer) return null;

  const handleReservation = () => {
    // Avanza al pago en vez de cerrar
    setIsPaymentStep(true);
  };

  const handleCalendarClick = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    setSelectedDate(dateString);
  };

  const handlePayNow = () => {
    // Validación mínima según método
    if (paymentMethod === 'tarjeta') {
      const { cardName, cardNumber, cardExpiry, cardCvv } = paymentData;
      if (!cardName || !cardNumber || !cardExpiry || !cardCvv) return;
    } else {
      if (!paymentData.phone) return;
    }
    setIsPayAlertOpen(true);
  };

  const discountPercentage = Math.round(((offer.originalPrice - offer.discountedPrice) / offer.originalPrice) * 100);

  return (
    <>
    <Modal isOpen={isOpen} onClose={onClose} title={isPaymentStep ? 'Pago de tu reserva' : offer.title}>
      <div className="offer-modal-content">
        {/* Imagen de la oferta */}
        {!isPaymentStep && (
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
        )}

        {/* Información de precios */}
        {!isPaymentStep && (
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
        )}

        {/* Detalles de la oferta */}
        {!isPaymentStep && (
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
        )}

        {/* Selector de fechas */}
        {!isPaymentStep && (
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
        )}

        {/* Selector de huéspedes */}
        {!isPaymentStep && (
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
        )}

        {/* Paso de pago */}
        {isPaymentStep && (
          <div className="payment-section">
            <h3>Selecciona tu método de pago</h3>
            <div className="payment-methods">
              <button
                className={`payment-method-btn ${paymentMethod === 'yape' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('yape')}
                aria-pressed={paymentMethod === 'yape'}
              >
                Yape
              </button>
              <button
                className={`payment-method-btn ${paymentMethod === 'plin' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('plin')}
                aria-pressed={paymentMethod === 'plin'}
              >
                Plin
              </button>
              <button
                className={`payment-method-btn ${paymentMethod === 'tarjeta' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('tarjeta')}
                aria-pressed={paymentMethod === 'tarjeta'}
              >
                Tarjeta
              </button>
            </div>

            {paymentMethod !== 'tarjeta' && (
              <div className="payment-form">
                <label className="payment-label">Número de celular asociado</label>
                <input
                  type="tel"
                  className="payment-input"
                  placeholder="9XXXXXXXX"
                  value={paymentData.phone}
                  onChange={(e)=>setPaymentData(prev=>({ ...prev, phone: e.target.value }))}
                />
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
                  <input
                    className="payment-input"
                    placeholder="Nombre y Apellido"
                    value={paymentData.cardName}
                    onChange={(e)=>setPaymentData(prev=>({ ...prev, cardName: e.target.value }))}
                  />
                </div>
                <div className="grid-col full">
                  <label className="payment-label">Número de tarjeta</label>
                  <input
                    inputMode="numeric"
                    className="payment-input"
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={(e)=>setPaymentData(prev=>({ ...prev, cardNumber: e.target.value }))}
                  />
                </div>
                <div className="grid-col">
                  <label className="payment-label">Vencimiento</label>
                  <input
                    className="payment-input"
                    placeholder="MM/AA"
                    value={paymentData.cardExpiry}
                    onChange={(e)=>setPaymentData(prev=>({ ...prev, cardExpiry: e.target.value }))}
                  />
                </div>
                <div className="grid-col">
                  <label className="payment-label">CVV</label>
                  <input
                    inputMode="numeric"
                    className="payment-input"
                    placeholder="123"
                    value={paymentData.cardCvv}
                    onChange={(e)=>setPaymentData(prev=>({ ...prev, cardCvv: e.target.value }))}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Botones de acción */}
        <div className="modal-actions">
          {!isPaymentStep ? (
            <>
              <button 
                className="reservation-button"
                onClick={handleReservation}
                disabled={!selectedDate}
              >
                <FaCreditCard />
                Continuar a pago
              </button>
              <button 
                className="close-button"
                onClick={onClose}
              >
                Cerrar
              </button>
            </>
          ) : (
            <>
              <button 
                className="reservation-button pay-now"
                onClick={handlePayNow}
              >
                Pagar ahora
              </button>
              <button 
                className="close-button"
                onClick={() => setIsPaymentStep(false)}
              >
                Volver
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>

    {/* Alerta sencilla post-pago */}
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

export default OfferModal;

