import { useState } from 'react';
import { useApp } from '../context/AppContext';

const ResumoFinanceiro = ({ onOpenRelatorios }) => {
  const [periodoAtivo, setPeriodoAtivo] = useState('hoje');
  const { calcularReceitas } = useApp();

  const receita = calcularReceitas(periodoAtivo);
  const despesas = periodoAtivo === 'hoje' ? 70 : periodoAtivo === 'mensal' ? 500 : 3000;
  const saldo = receita - despesas;

  const getPeriodoLabel = () => {
    switch (periodoAtivo) {
      case 'hoje': return 'Hoje';
      case 'mensal': return 'Mensal';
      case 'anual': return 'Anual';
      default: return 'Hoje';
    }
  };

  return (
    <section className="resumo-financeiro">
      <h2>Resumo Financeiro</h2>
      
      <div className="tabs-financeiro">
        <button 
          className={`tab ${periodoAtivo === 'hoje' ? 'active' : ''}`}
          onClick={() => setPeriodoAtivo('hoje')}
        >
          Hoje
        </button>
        <button 
          className={`tab ${periodoAtivo === 'mensal' ? 'active' : ''}`}
          onClick={() => setPeriodoAtivo('mensal')}
        >
          Mensal
        </button>
        <button 
          className={`tab ${periodoAtivo === 'anual' ? 'active' : ''}`}
          onClick={() => setPeriodoAtivo('anual')}
        >
          Anual
        </button>
      </div>

      <div className="financeiro-content">
        <div className="financeiro-item receita">
          <span>Receita {getPeriodoLabel()}</span>
          <h3>R$ {receita.toFixed(2)}</h3>
        </div>
        <div className="financeiro-valor-grande">
          <span className="valor-positivo">+R$ {receita.toFixed(2)}</span>
        </div>
        
        <div className="financeiro-item despesa">
          <span>Despesas</span>
          <h3 className="texto-vermelho">-R$ {despesas.toFixed(2)}</h3>
        </div>
        <div className="financeiro-valor-grande">
          <span className="valor-negativo">-R$ {despesas.toFixed(2)}</span>
        </div>

        <div className="financeiro-item saldo">
          <span>Saldo</span>
          <h3 className={saldo >= 0 ? '' : 'texto-vermelho'}>
            R$ {saldo.toFixed(2)}
          </h3>
        </div>
      </div>

      <button className="btn-relatorios" onClick={onOpenRelatorios}>
        Ver Relatórios
      </button>
    </section>
  );
};

export default ResumoFinanceiro;
