import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Modal from '../../components/Modal/Modal';
import './auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setAlertMsg(`¡Bienvenido de vuelta! Has iniciado sesión como ${email}.`);
    setIsAlertOpen(true);
  };

  return (
    <div className="home">
      <Header />
      <section className="auth-wrapper">
        <div className="auth-card">
          <h1 className="auth-title">Inicia sesión</h1>
          <form onSubmit={handleSubmit} className="auth-form">
            <label className="auth-label">Correo electrónico</label>
            <input
              type="email"
              className="auth-input"
              placeholder="nombre@correo.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />

            <label className="auth-label">Contraseña</label>
            <div className="auth-input-group">
              <input
                type={showPwd ? 'text' : 'password'}
                className="auth-input"
                placeholder="••••••••"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="auth-eye"
                onClick={()=>setShowPwd(!showPwd)}
                aria-label="Mostrar u ocultar contraseña"
              >
                {showPwd ? '🙈' : '👁️'}
              </button>
            </div>

            <button type="submit" className="auth-submit">Inicia sesión</button>

            <p className="auth-small">
              ¿No tienes cuenta? <a className="auth-link" href="/register">Regístrate</a>
            </p>
          </form>
        </div>
      </section>
      <Modal isOpen={isAlertOpen} onClose={()=>setIsAlertOpen(false)} title="Inicio de sesión exitoso">
        <p style={{margin:0}}>{alertMsg}</p>
      </Modal>
      <Footer />
    </div>
  );
};

export default Login;


