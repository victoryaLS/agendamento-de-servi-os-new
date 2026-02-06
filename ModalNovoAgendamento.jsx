import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from './Modal';

const ModalNovoAgendamento = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    cliente: '',
    servico: '',
    data: '',
    hora: '',
    valor: ''
  });

  const { clientes, adicionarAgendamento } = useApp();

  const servicos = [
    { value: 'manicure', label: 'Manicure' },
    { value: 'pedicure', label: 'Pedicure' },
    { value: 'combo', label: 'Manicure + Pedicure' },
    { value: 'decoracao', label: 'Decoração de Unhas' },
    { value: 'blindagem', label: 'Blindagem' }
  ];

  // 📅 Data de hoje no formato YYYY-MM-DD (para o input date)
  const hoje = new Date();
  const hojeISO = hoje.toISOString().split('T')[0];

  // ⏰ Hora atual no formato HH:MM (para o input time)
  const horaAtual = hoje.toTimeString().slice(0, 5);

  // ✅ Se escolher data passada (autofill/bug), limpa data e hora
  useEffect(() => {
    if (formData.data && formData.data < hojeISO) {
      setFormData(prev => ({ ...prev, data: '', hora: '' }));
    }
  }, [formData.data, hojeISO]);

  // ✅ Se a data for hoje e o horário for passado, limpa o horário
  useEffect(() => {
    if (formData.data === hojeISO && formData.hora && formData.hora < horaAtual) {
      setFormData(prev => ({ ...prev, hora: '' }));
    }
  }, [formData.data, formData.hora, hojeISO, horaAtual]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.cliente || !formData.servico || !formData.data || !formData.hora || !formData.valor) {
      alert('❌ Por favor, preencha todos os campos!');
      return;
    }

    // 🛡️ Validação final (segurança extra)
    if (formData.data < hojeISO) {
      alert('❌ Não é permitido agendar em datas passadas!');
      return;
    }

    if (formData.data === hojeISO && formData.hora < horaAtual) {
      alert('❌ Não é permitido agendar em horário passado!');
      return;
    }

    const clienteSelecionado = clientes.find(c => c.id === parseInt(formData.cliente, 10));
    const nomeCliente = clienteSelecionado ? clienteSelecionado.nome : formData.cliente;

    const servicoSelecionado = servicos.find(s => s.value === formData.servico);
    const nomeServico = servicoSelecionado ? servicoSelecionado.label : formData.servico;

    const agendamento = {
      cliente: nomeCliente,
      servico: nomeServico,
      data: formData.data,
      hora: formData.hora,
      valor: parseFloat(formData.valor)
    };

    adicionarAgendamento(agendamento);
    alert('✅ Agendamento criado com sucesso!');

    setFormData({ cliente: '', servico: '', data: '', hora: '', valor: '' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Novo Agendamento">
      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Cliente</label>
          <select id="cliente" value={formData.cliente} onChange={handleChange} required>
            <option value="">Selecione um cliente</option>
            {clientes.map(cliente => (
              <option key={cliente.id} value={cliente.id}>
                {cliente.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label>Serviço</label>
          <select id="servico" value={formData.servico} onChange={handleChange} required>
            <option value="">Selecione o serviço</option>
            {servicos.map(servico => (
              <option key={servico.value} value={servico.value}>
                {servico.label}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label>Data</label>
          <input
            type="date"
            id="data"
            value={formData.data}
            onChange={handleChange}
            min={hojeISO} // ✅ bloqueia datas passadas
            required
          />
        </div>

        <div className="campo">
          <label>Horário</label>
          <input
            type="time"
            id="hora"
            value={formData.hora}
            onChange={handleChange}
            min={formData.data === hojeISO ? horaAtual : undefined} // ✅ bloqueia horários passados HOJE
            required
          />
        </div>

        <div className="campo">
          <label>Valor (R$)</label>
          <input
            type="number"
            id="valor"
            step="0.01"
            value={formData.valor}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Agendar</button>
      </form>
    </Modal>
  );
};

export default ModalNovoAgendamento;

