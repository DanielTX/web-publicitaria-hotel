import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';
import Modal from '../Modal/Modal';
import './Footer.css';

const Footer = () => {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [infoTitle, setInfoTitle] = useState('');
  const [infoContent, setInfoContent] = useState('');

  const openInfo = (title, content) => {
    setInfoTitle(title);
    setInfoContent(content);
    setIsInfoOpen(true);
  };

  const handleInfoClick = (e, title, content) => {
    e.preventDefault();
    openInfo(title, content);
  };
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Logo y descripción */}
          <div className="footer-section footer-logo-section">
            <div className="footer-logo">
              <h3>TERRUÑO HOTEL</h3>
              <p className="logo-subtitle">Hotels & Resorts</p>
              <p className="logo-description">
                Descubre la autenticidad y el lujo en los destinos más fascinantes de Perú.
              </p>
            </div>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Sobre nosotros */}
          <div className="footer-section">
            <h4>Sobre nosotros</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Nuestra historia','Terruño Hotel nació con el propósito de mostrar la autenticidad del Perú a través de experiencias únicas de hospitalidad.')}>Nuestra historia</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Misión y visión','Nuestra misión es ofrecer estadías memorables; nuestra visión, ser referentes de la hospitalidad peruana.')}>Misión y visión</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Sostenibilidad','Comprometidos con prácticas responsables que cuidan el medio ambiente y promueven el desarrollo local.')}>Sostenibilidad</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Trabaja con nosotros','Únete a nuestro equipo y crece profesionalmente en la industria hotelera.')}>Trabaja con nosotros</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Sala de prensa','Encuentra notas de prensa, recursos e información institucional actualizada.')}>Sala de prensa</a></li>
            </ul>
          </div>

          {/* Experiencias */}
          <div className="footer-section">
            <h4>Experiencias</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Destinos','Explora nuestros hoteles y experiencias en los destinos más fascinantes del Perú.')}>Destinos</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Experiencias únicas','Alojamientos, tours y actividades seleccionadas para que vivas el Perú auténtico.')}>Experiencias únicas</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Gastronomía','Disfruta de cocina peruana e internacional en nuestros restaurantes y bares.')}>Gastronomía</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Aventura','Desde la costa hasta los Andes y la Amazonía, vive aventuras inolvidables.')}>Aventura</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Cultura','Conecta con la historia, el arte y las tradiciones de cada destino.')}>Cultura</a></li>
            </ul>
          </div>

          {/* Soporte */}
          <div className="footer-section">
            <h4>Soporte</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Centro de ayuda','¿Necesitas asistencia? Nuestro equipo está disponible para ayudarte en tu proceso de reserva y estadía.')}>Centro de ayuda</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Contacto','Escríbenos a reservas@casa-andina.com o llámanos al +51 1 201 5000.')}>Contacto</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Reservas','Gestiona tus reservas, actualiza datos y consulta disponibilidad con nuestro equipo.')}>Reservas</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Política de cancelación','Conoce nuestras condiciones de cambios y cancelaciones antes de tu viaje.')}>Política de cancelación</a></li>
              <li><a href="#" onClick={(e)=>handleInfoClick(e,'Preguntas frecuentes','Resolvemos tus dudas más comunes sobre reservas, servicios y pagos.')}>Preguntas frecuentes</a></li>
            </ul>
          </div>

          {/* Información de contacto */}
          <div className="footer-section footer-contact">
            <h4>Contacto</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <div className="contact-text">
                  <span>Av. El Sol 627, Cusco</span>
                  <span>Perú</span>
                </div>
              </div>
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <div className="contact-text">
                  <span>+51 84 23 2100</span>
                  <span>+51 1 201 5000</span>
                </div>
              </div>
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <div className="contact-text">
                  <span>reservas@casa-andina.com</span>
                </div>
              </div>
              <div className="contact-item">
                <FaGlobe className="contact-icon" />
                <div className="contact-text">
                  <span>www.casa-andina.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-bottom-left">
              <p>&copy; 2024 Terruño Hotel. Todos los derechos reservados.</p>
            </div>
            <div className="footer-bottom-right">
              <div className="footer-legal">
                <a href="#" onClick={(e)=>handleInfoClick(e,'Política de Privacidad','Protegemos tus datos personales conforme a la normativa vigente.')}>Política de Privacidad</a>
                <a href="#" onClick={(e)=>handleInfoClick(e,'Términos y Condiciones','Revisa las condiciones de uso de nuestro sitio y servicios.')}>Términos y Condiciones</a>
                <a href="#" onClick={(e)=>handleInfoClick(e,'Política de Cookies','Usamos cookies para mejorar tu experiencia y analizar el tráfico.')}>Política de Cookies</a>
              </div>
            </div>
          </div>
        </div>

        {/* Modal informativo reutilizando estilos del sitio */}
        <Modal isOpen={isInfoOpen} onClose={()=>setIsInfoOpen(false)} title={infoTitle}>
          <div style={{color:'#333', lineHeight:1.6}}>
            <p style={{margin:0}}>{infoContent}</p>
          </div>
        </Modal>
      </div>
    </footer>
  );
};

export default Footer;

