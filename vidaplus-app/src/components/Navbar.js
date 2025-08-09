import React from 'react';
import './Navbar.css';
import { FaUserCircle } from 'react-icons/fa';
// 1. IMPORTA A IMAGEM DO LOGO COLORIDO
import logoColorido from '../assets/LVidaPlus.png'; 

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        {/* 2. USA A IMAGEM AQUI */}
        <img src={logoColorido} alt="VidaPlus" />
      </div>
      <div className="navbar-links">
        <a href="/">Iniciar</a>
        <a href="/">Agendamentos</a>
        <a href="/">Meu Histórico</a>
        <a href="/">Configurações</a>
      </div>
      <div className="navbar-profile">
        <FaUserCircle size={28} />
      </div>
    </nav>
  );
}

export default Navbar;