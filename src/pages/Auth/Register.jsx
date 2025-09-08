import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Modal from '../../components/Modal/Modal';
import './auth.css';

const Register = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', docType: 'DNI', docNumber: '', phone: '', email: '', password: '', password2: ''
  });
  const [showPwd1, setShowPwd1] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.password2) {
      setAlertMsg('Las contraseñas no coinciden');
      setIsAlertOpen(true);
      return;
    }
    setAlertMsg(`¡Registro exitoso! Bienvenido, ${form.firstName} ${form.lastName}.`);
    setIsAlertOpen(true);
  };

  return (
    <div className="home">
      <Header />
      <section className="auth-wrapper">
        <div className="auth-card">
          <h1 className="auth-title">Regístrate</h1>
          <form onSubmit={handleSubmit} className="auth-form grid-2">
            <div className="grid-col">
              <label className="auth-label">Nombres</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} className="auth-input" required />
            </div>
            <div className="grid-col">
              <label className="auth-label">Apellidos</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} className="auth-input" required />
            </div>

            <div className="grid-col">
              <label className="auth-label">Tipo de documento</label>
              <select name="docType" value={form.docType} onChange={handleChange} className="auth-input">
                <option>DNI</option>
                <option>CE</option>
                <option>PASAPORTE</option>
              </select>
            </div>
            <div className="grid-col">
              <label className="auth-label">Número de documento</label>
              <input name="docNumber" value={form.docNumber} onChange={handleChange} className="auth-input" required />
            </div>

            <div className="grid-col">
              <label className="auth-label">Número de celular</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="auth-input" required />
            </div>
            <div className="grid-col">
              <label className="auth-label">Correo electrónico</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="auth-input" required />
            </div>

            <div className="grid-col">
              <label className="auth-label">Crear una contraseña</label>
              <div className="auth-input-group">
                <input type={showPwd1 ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} className="auth-input" required />
                <button type="button" className="auth-eye" onClick={()=>setShowPwd1(!showPwd1)}>{showPwd1 ? '🙈' : '👁️'}</button>
              </div>
            </div>
            <div className="grid-col">
              <label className="auth-label">Repetir la contraseña creada</label>
              <div className="auth-input-group">
                <input type={showPwd2 ? 'text' : 'password'} name="password2" value={form.password2} onChange={handleChange} className="auth-input" required />
                <button type="button" className="auth-eye" onClick={()=>setShowPwd2(!showPwd2)}>{showPwd2 ? '🙈' : '👁️'}</button>
              </div>
            </div>

            <div className="grid-col full">
              <button type="submit" className="auth-submit">Registrarme</button>
            </div>
          </form>
        </div>
      </section>
      <Modal isOpen={isAlertOpen} onClose={()=>setIsAlertOpen(false)} title="Aviso">
        <p style={{margin:0}}>{alertMsg}</p>
      </Modal>
      <Footer />
    </div>
  );
};

export default Register;


