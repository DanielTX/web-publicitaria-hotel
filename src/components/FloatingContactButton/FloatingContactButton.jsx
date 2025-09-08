import React, { useState } from 'react';
import { FaComment, FaTimes } from 'react-icons/fa';
import ContactModal from '../ContactModal/ContactModal';
import './FloatingContactButton.css';

const FloatingContactButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Botón flotante */}
      <button 
        className={`floating-contact-btn ${isModalOpen ? 'floating-contact-btn--active' : ''}`}
        onClick={handleOpenModal}
        aria-label="Abrir formulario de contacto"
        title="Contáctanos"
      >
        {isModalOpen ? <FaTimes /> : <FaComment />}
      </button>

      {/* Modal de contacto */}
      <ContactModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default FloatingContactButton;
