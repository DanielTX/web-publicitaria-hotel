import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaChevronDown, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleDropdownEnter = (dropdownName) => {
    setActiveDropdown(dropdownName);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo a la izquierda */}
        <div className="logo">
          <Link to="/">
            <span className="logo-text">TERRUÑO HOTEL</span>
            <span className="logo-subtitle">Hotels & Resorts</span>
          </Link>
        </div>
        
        {/* Menú central */}
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li 
              className="nav-item"
              onMouseEnter={() => handleDropdownEnter('destinos')}
              onMouseLeave={handleDropdownLeave}
            >
              <Link to="/destinos" className="nav-link">
                Destinos
                <FaChevronDown className="dropdown-icon" />
              </Link>
              {/* Dropdown para Destinos */}
              <div 
                className={`dropdown-menu ${activeDropdown === 'destinos' ? 'dropdown-open' : ''}`}
                onMouseEnter={() => handleDropdownEnter('destinos')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="dropdown-content">
                  <div className="dropdown-section">
                    <h4>Nuestros Destinos</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/destinos/lima">Lima (5)</Link></li>
                      <li><Link to="/destinos/piura">Piura (2)</Link></li>
                      <li><Link to="/destinos/tacna">Tacna (1)</Link></li>
                      <li><Link to="/destinos/paracas">Paracas (1)</Link></li>
                      <li><Link to="/destinos/ica">Ica (1)</Link></li>
                    </ul>
                  </div>
                  <div className="dropdown-section">
                    <h4>Destinos Populares</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/destinos/cusco">Cusco (5)</Link></li>
                      <li><Link to="/destinos/arequipa">Arequipa (3)</Link></li>
                      <li><Link to="/destinos/machu-picchu">Machu Picchu (1)</Link></li>
                      <li><Link to="/destinos/valle-sagrado">Valle Sagrado (1)</Link></li>
                      <li><Link to="/destinos/puno">Puno (2)</Link></li>
                    </ul>
                  </div>
                  <div className="dropdown-section">
                    <h4>Nuevos Destinos</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/destinos/amazonas">Amazonas (1)</Link></li>
                      <li><Link to="/destinos/ayacucho">Ayacucho (1)</Link></li>
                      <li><Link to="/destinos/cajamarca">Cajamarca (1)</Link></li>
                      <li><Link to="/destinos/chiclayo">Chiclayo (1)</Link></li>
                      <li><Link to="/destinos/trujillo">Trujillo (1)</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            
            <li 
              className="nav-item"
              onMouseEnter={() => handleDropdownEnter('restaurantes')}
              onMouseLeave={handleDropdownLeave}
            >
              <Link to="/restaurantes" className="nav-link">
                Restaurantes
                <FaChevronDown className="dropdown-icon" />
              </Link>
              {/* Dropdown para Restaurantes */}
              <div 
                className={`dropdown-menu ${activeDropdown === 'restaurantes' ? 'dropdown-open' : ''}`}
                onMouseEnter={() => handleDropdownEnter('restaurantes')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="dropdown-content">
                  <div className="dropdown-section">
                    <h4>Restaurantes por Ciudad</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/restaurantes/lima">Lima (8)</Link></li>
                      <li><Link to="/restaurantes/cusco">Cusco (5)</Link></li>
                      <li><Link to="/restaurantes/arequipa">Arequipa (3)</Link></li>
                      <li><Link to="/restaurantes/paracas">Paracas (2)</Link></li>
                      <li><Link to="/restaurantes/machu-picchu">Machu Picchu (1)</Link></li>
                    </ul>
                  </div>
                  <div className="dropdown-section">
                    <h4>Tipos de Cocina</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/restaurantes/gourmet">Cocina Gourmet</Link></li>
                      <li><Link to="/restaurantes/tradicional">Cocina Tradicional</Link></li>
                      <li><Link to="/restaurantes/internacional">Cocina Internacional</Link></li>
                      <li><Link to="/restaurantes/mariscos">Especialidad en Mariscos</Link></li>
                      <li><Link to="/restaurantes/vegetariano">Opción Vegetariana</Link></li>
                    </ul>
                  </div>
                  <div className="dropdown-section">
                    <h4>Experiencias</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/restaurantes/rooftop">Rooftop & Terraza</Link></li>
                      <li><Link to="/restaurantes/romantico">Cena Romántica</Link></li>
                      <li><Link to="/restaurantes/familiar">Ambiente Familiar</Link></li>
                      <li><Link to="/restaurantes/bar">Bar & Coctelería</Link></li>
                      <li><Link to="/restaurantes/desayuno">Desayuno Buffet</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            
            <li 
              className="nav-item"
              onMouseEnter={() => handleDropdownEnter('ofertas')}
              onMouseLeave={handleDropdownLeave}
            >
              <Link to="/ofertas" className="nav-link">
                Ofertas
                <FaChevronDown className="dropdown-icon" />
              </Link>
              {/* Dropdown para Ofertas */}
              <div 
                className={`dropdown-menu ${activeDropdown === 'ofertas' ? 'dropdown-open' : ''}`}
                onMouseEnter={() => handleDropdownEnter('ofertas')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="dropdown-content">
                  <div className="dropdown-section">
                    <h4>Ofertas Especiales</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/ofertas/early-bird">Early Bird - 30% OFF</Link></li>
                      <li><Link to="/ofertas/last-minute">Last Minute - 40% OFF</Link></li>
                      <li><Link to="/ofertas/fin-de-semana">Fin de Semana - 25% OFF</Link></li>
                      <li><Link to="/ofertas/luna-de-miel">Luna de Miel - 35% OFF</Link></li>
                      <li><Link to="/ofertas/familia">Paquete Familiar - 20% OFF</Link></li>
                    </ul>
                  </div>
                  <div className="dropdown-section">
                    <h4>Ofertas por Destino</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/ofertas/machu-picchu">Machu Picchu - 3D/2N</Link></li>
                      <li><Link to="/ofertas/cusco">Cusco - 4D/3N</Link></li>
                      <li><Link to="/ofertas/lima">Lima - 2D/1N</Link></li>
                      <li><Link to="/ofertas/arequipa">Arequipa - 3D/2N</Link></li>
                      <li><Link to="/ofertas/paracas">Paracas - 2D/1N</Link></li>
                    </ul>
                  </div>
                  <div className="dropdown-section">
                    <h4>Experiencias Incluidas</h4>
                    <ul className="dropdown-links">
                      <li><Link to="/ofertas/all-inclusive">Todo Incluido</Link></li>
                      <li><Link to="/ofertas/desayuno">Desayuno Incluido</Link></li>
                      <li><Link to="/ofertas/transfers">Transfers Gratis</Link></li>
                      <li><Link to="/ofertas/tours">Tours Incluidos</Link></li>
                      <li><Link to="/ofertas/spa">Spa & Wellness</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>

        {/* Acciones a la derecha */}
        <div className="header-actions">
          <div className="user-dropdown-container">
            <button 
              className="user-btn"
              onClick={toggleUserDropdown}
              aria-label="Menú de usuario"
            >
              <FaUser />
            </button>
            {/* Dropdown para Usuario */}
            <div className={`user-dropdown ${isUserDropdownOpen ? 'user-dropdown-open' : ''}`}>
              <div className="user-dropdown-content">
                <Link to="/login" className="user-dropdown-link">
                  <FaSignInAlt />
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="user-dropdown-link">
                  <FaUserPlus />
                  Registrar Usuario
                </Link>
              </div>
            </div>
          </div>
          
          <button className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;