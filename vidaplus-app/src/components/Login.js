import React from 'react';
import './Login.css';
import logoBranco from '../assets/LogoVidaPlusBranco.png'; // Usando o logo branco

// 1. Recebemos a propriedade 'onLogin' aqui
function Login({ onLogin }) {
  return (
    <div className="login-box">
      <div className="login-image-section">
        <img src={logoBranco} alt="Logo da VidaPlus" className="login-logo-img" />
      </div>

      <div className="login-form-section">
        <form>
          <h1>LOGIN</h1>
          <label htmlFor="email">E-mail:</label>
          <input type="email" id="email" name="email" placeholder="Digite seu e-mail" />
          <label htmlFor="password">Senha:</label>
          <input type="password" id="password" name="password" placeholder="Digite sua senha" />
          <a href="/" className="forgot-password">Esqueceu sua senha?</a>

          {/* 2. Mudamos o 'type' para 'button' e adicionamos o 'onClick' */}
          <button type="button" className="login-button" onClick={onLogin}>
            Fazer Login
          </button>

          <p className="register-link">
            Não tem uma conta? <a href="/">Registre-se</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;