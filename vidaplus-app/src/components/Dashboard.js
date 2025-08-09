import React from 'react';
import './Dashboard.css';
import { FaCalendarCheck, FaFileMedicalAlt, FaReceipt, FaPlusCircle } from 'react-icons/fa';

// Array de dados de exemplo. Em um projeto real, isso viria de um banco de dados ou API.
const resultadosExemplo = [
  { id: 1, nome: 'Exame de Sangue Completo' },
  { id: 2, nome: 'Eletrocardiograma' },
  { id: 3, nome: 'Receita Dermatologista' },
];

function Dashboard() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Olá, Ozélia!</h1>
        <p>Como está se sentindo hoje? Aqui você pode acompanhar sua saúde.</p>
      </header>

      {/* Grid com cards de resumo e atalhos */}
      <div className="summary-cards-grid">
        <div className="card summary-card">
          <div className="card-content">
            <strong>Agendar Nova Consulta</strong>
            <span className="icon-plus">+</span>
          </div>
          <FaPlusCircle className="card-background-icon" />
        </div>

        <div className="card summary-card">
          <div className="card-content">
            <strong>Consultas Agendadas</strong>
            <span className="metric-number yellow">2</span>
          </div>
          <FaCalendarCheck className="card-background-icon" />
        </div>

        <div className="card summary-card">
          <div className="card-content">
            <strong>Resultados de Exames</strong>
            <span className="metric-number blue">3</span>
          </div>
          <FaFileMedicalAlt className="card-background-icon" />
        </div>

        <div className="card summary-card">
          <div className="card-content">
            <strong>Minhas Receitas</strong>
            <span className="metric-number green">6</span>
          </div>
          <FaReceipt className="card-background-icon" />
        </div>
      </div>

      {/* Grid com cards de informação detalhada */}
      <div className="detail-cards-grid">
        <div className="card detail-card-large">
          <h2>Próxima Consulta</h2>
          <p><strong>Especialidade:</strong> Cardiologista</p>
          <p><strong>Profissional:</strong> Dr. Artur Mendes</p>
          <p><strong>Tipo:</strong> Teleconsulta</p>
          <p><strong>Data:</strong> 15/08/2025 - 14:30</p>
        </div>
        
        <div className="card detail-card-large">
          <h2>Resultados Recentes</h2>
          <ul>
            {/* Aqui usamos a função .map() para percorrer a lista 'resultadosExemplo' 
              e criar um item de lista <li> para cada resultado.
              Isso torna o código dinâmico e preparado para dados reais.
            */}
            {resultadosExemplo.map((resultado) => (
              <li key={resultado.id}>
                <span>&bull; {resultado.nome}</span>
                <span>&nbsp;-&nbsp;</span>
                <a className="result-link">Ver resultado</a>
              </li>
            ))}
          </ul>
          <a className="see-all-link">Ver Todos</a>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;