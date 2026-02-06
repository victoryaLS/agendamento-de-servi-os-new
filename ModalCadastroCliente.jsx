import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from './Modal';

const ModalCadastroCliente = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: ''
  });
  const { adicionarCliente } = useApp();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.telefone) {
      alert('❌ Por favor, preencha os campos obrigatórios!');
      return;
    }

    adicionarCliente(formData);
    alert('✅ Cliente cadastrado com sucesso!');
    
    setFormData({
      nome: '',
      telefone: '',
      email: ''
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cadastrar Cliente">
      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Nome Completo</label>
          <input
            type="text"
            id="nome"
            value={formData.nome}
            onChange={handleChange}
            required
          />
        </div>
        <div className="campo">
          <label>Telefone</label>
          <input
            type="tel"
            id="telefone"
            value={formData.telefone}
            onChange={handleChange}
            required
          />
        </div>
        <div className="campo">
          <label>E-mail (opcional)</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Cadastrar Cliente</button>
      </form>
    </Modal>
  );
};

export default ModalCadastroCliente;
