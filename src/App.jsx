import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Destinos from './pages/Destinos/Destinos';
import Restaurantes from './pages/Restaurantes/Restaurantes';
import Ofertas from './pages/Ofertas/Ofertas';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/destinos/:slug" element={<Destinos />} />
          <Route path="/restaurantes" element={<Restaurantes />} />
          <Route path="/restaurantes/:slug" element={<Restaurantes />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/ofertas/:slug" element={<Ofertas />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contacto" element={<div>Página de Contacto - En desarrollo</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;