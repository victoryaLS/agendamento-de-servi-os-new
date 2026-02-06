import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from './Modal';

const ModalRelatorios = ({ isOpen, onClose }) => {
  const [periodoAtivo, setPeriodoAtivo] = useState('mes');
  const { agendamentos, calcularReceitas } = useApp();

  const gerarRelatorio = () => {
    const receita = calcularReceitas(
      periodoAtivo === 'dia' ? 'hoje' : 
      periodoAtivo === 'mes' ? 'mensal' : 'anual'
    );
    
    const despesas = periodoAtivo === 'dia' ? 70 : 
                     periodoAtivo === 'mes' ? 500 : 3000;
    
    const saldo = receita - despesas;
    
    const totalAgendamentos = periodoAtivo === 'dia' 
      ? agendamentos.filter(a => {
          const hoje = new Date();
          const dataAgendamento = new Date(a.data);
          return dataAgendamento.toDateString() === hoje.toDateString();
        }).length
      : periodoAtivo === 'mes'
      ? agendamentos.filter(a => {
          const hoje = new Date();
          const dataAgendamento = new Date(a.data);
          return dataAgendamento.getMonth() === hoje.getMonth() &&
                 dataAgendamento.getFullYear() === hoje.getFullYear();
        }).length
      : agendamentos.length;

    return (
      <div className="relatorio-detalhado">
        <div className="relatorio-item">
          <span>Período:</span>
          <strong>
            {periodoAtivo === 'dia' ? 'Hoje' : 
             periodoAtivo === 'semana' ? 'Esta Semana' :
             periodoAtivo === 'mes' ? 'Este Mês' : 'Este Ano'}
          </strong>
        </div>
        <div className="relatorio-item">
          <span>Total de Agendamentos:</span>
          <strong>{totalAgendamentos}</strong>
        </div>
        <div className="relatorio-item">
          <span>Receitas:</span>
          <strong className="valor-positivo">R$ {receita.toFixed(2)}</strong>
        </div>
        <div className="relatorio-item">
          <span>Despesas:</span>
          <strong className="valor-negativo">R$ {despesas.toFixed(2)}</strong>
        </div>
        <div className="relatorio-item destaque">
          <span>Saldo:</span>
          <strong className={saldo >= 0 ? 'valor-positivo' : 'valor-negativo'}>
            R$ {saldo.toFixed(2)}
          </strong>
        </div>
      </div>
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Relatórios Financeiros" size="large">
      <div className="relatorio-content">
        <div className="periodo-selector">
          <button 
            className={periodoAtivo === 'dia' ? 'active' : ''}
            onClick={() => setPeriodoAtivo('dia')}
          >
            Dia
          </button>
          <button 
            className={periodoAtivo === 'semana' ? 'active' : ''}
            onClick={() => setPeriodoAtivo('semana')}
          >
            Semana
          </button>
          <button 
            className={periodoAtivo === 'mes' ? 'active' : ''}
            onClick={() => setPeriodoAtivo('mes')}
          >
            Mês
          </button>
          <button 
            className={periodoAtivo === 'ano' ? 'active' : ''}
            onClick={() => setPeriodoAtivo('ano')}
          >
            Ano
          </button>
        </div>
        <div id="relatorioResultado">
          {gerarRelatorio()}
        </div>
      </div>
    </Modal>
  );
};

export default ModalRelatorios;
