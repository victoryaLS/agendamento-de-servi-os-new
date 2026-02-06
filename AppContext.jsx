import { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [clientes, setClientes] = useState([]);
  const [agendamentos, setAgendamentos] = useState([]);
  const [formasPagamento, setFormasPagamento] = useState({
    dinheiro: true,
    credito: true,
    debito: true,
    pix: true
  });

  useEffect(() => {
    const clientesSalvos = localStorage.getItem('clientes');
    const agendamentosSalvos = localStorage.getItem('agendamentos');
    const formasPagamentoSalvas = localStorage.getItem('formasPagamento');

    if (clientesSalvos) {
      setClientes(JSON.parse(clientesSalvos));
    }

    if (agendamentosSalvos) {
      setAgendamentos(JSON.parse(agendamentosSalvos));
    } else {
      const exemplos = [
        {
          id: 1,
          cliente: 'Aline Santos',
          servico: 'Manicure',
          data: '2026-04-24',
          hora: '14:00',
          valor: 50.00
        },
        {
          id: 2,
          cliente: 'Carla Oliveira',
          servico: 'Pedicure',
          data: '2026-04-24',
          hora: '16:00',
          valor: 45.00
        }
      ];
      setAgendamentos(exemplos);
      localStorage.setItem('agendamentos', JSON.stringify(exemplos));
    }

    if (formasPagamentoSalvas) {
      setFormasPagamento(JSON.parse(formasPagamentoSalvas));
    }
  }, []);

  const adicionarCliente = (cliente) => {
    const novoCliente = {
      id: Date.now(),
      ...cliente
    };
    const novosClientes = [...clientes, novoCliente];
    setClientes(novosClientes);
    localStorage.setItem('clientes', JSON.stringify(novosClientes));
    return novoCliente;
  };

  const adicionarAgendamento = (agendamento) => {
    const novoAgendamento = {
      id: Date.now(),
      ...agendamento
    };
    const novosAgendamentos = [...agendamentos, novoAgendamento];
    setAgendamentos(novosAgendamentos);
    localStorage.setItem('agendamentos', JSON.stringify(novosAgendamentos));
    return novoAgendamento;
  };

  const removerAgendamento = (id) => {
    const novosAgendamentos = agendamentos.filter(a => a.id !== id);
    setAgendamentos(novosAgendamentos);
    localStorage.setItem('agendamentos', JSON.stringify(novosAgendamentos));
  };

  const atualizarFormasPagamento = (novasFormas) => {
    setFormasPagamento(novasFormas);
    localStorage.setItem('formasPagamento', JSON.stringify(novasFormas));
  };

  const calcularReceitas = (periodo = 'hoje') => {
    const hoje = new Date();
    let agendamentosFiltrados = [];

    switch (periodo) {
      case 'hoje':
        agendamentosFiltrados = agendamentos.filter(a => {
          const dataAgendamento = new Date(a.data);
          return dataAgendamento.toDateString() === hoje.toDateString();
        });
        break;
      case 'mensal':
        agendamentosFiltrados = agendamentos.filter(a => {
          const dataAgendamento = new Date(a.data);
          return dataAgendamento.getMonth() === hoje.getMonth() &&
                 dataAgendamento.getFullYear() === hoje.getFullYear();
        });
        break;
      case 'anual':
        agendamentosFiltrados = agendamentos.filter(a => {
          const dataAgendamento = new Date(a.data);
          return dataAgendamento.getFullYear() === hoje.getFullYear();
        });
        break;
      default:
        agendamentosFiltrados = agendamentos;
    }

    return agendamentosFiltrados.reduce((total, a) => total + parseFloat(a.valor || 0), 0);
  };

  const value = {
    clientes,
    agendamentos,
    formasPagamento,
    adicionarCliente,
    adicionarAgendamento,
    removerAgendamento,
    atualizarFormasPagamento,
    calcularReceitas
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
