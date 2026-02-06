import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Modal from './Modal';

const ModalFormasPagamento = ({ isOpen, onClose }) => {
  const { formasPagamento, atualizarFormasPagamento } = useApp();
  const [formas, setFormas] = useState(formasPagamento);

  useEffect(() => {
    setFormas(formasPagamento);
  }, [formasPagamento, isOpen]);

  const handleChange = (forma) => {
    setFormas(prev => ({
      ...prev,
      [forma]: !prev[forma]
    }));
  };

  const handleSalvar = () => {
    atualizarFormasPagamento(formas);
    alert('✅ Formas de pagamento atualizadas com sucesso!');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Formas de Pagamento">
      <div className="formas-pagamento-list">
        <div className="forma-item">
          <span>💵 Dinheiro</span>
          <input
            type="checkbox"
            checked={formas.dinheiro}
            onChange={() => handleChange('dinheiro')}
          />
        </div>
        <div className="forma-item">
          <span>💳 Cartão de Crédito</span>
          <input
            type="checkbox"
            checked={formas.credito}
            onChange={() => handleChange('credito')}
          />
        </div>
        <div className="forma-item">
          <span>💳 Cartão de Débito</span>
          <input
            type="checkbox"
            checked={formas.debito}
            onChange={() => handleChange('debito')}
          />
        </div>
        <div className="forma-item">
          <span>📱 PIX</span>
          <input
            type="checkbox"
            checked={formas.pix}
            onChange={() => handleChange('pix')}
          />
        </div>
      </div>
      <button onClick={handleSalvar}>Salvar Configurações</button>
    </Modal>
  );
};

export default ModalFormasPagamento;
