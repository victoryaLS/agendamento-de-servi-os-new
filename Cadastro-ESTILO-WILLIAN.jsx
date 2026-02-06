import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Cadastro.css';

const Cadastro = () => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    senha: '',
    confirmarSenha: ''
  });
  
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { register } = useAuth();

  // Formatar telefone no estilo brasileiro
  const formatarTelefone = (valor) => {
    const numeros = valor.replace(/\D/g, '');
    
    if (numeros.length <= 2) {
      return numeros;
    } else if (numeros.length <= 6) {
      return `(${numeros.slice(0,2)}) ${numeros.slice(2)}`;
    } else if (numeros.length <= 10) {
      return `(${numeros.slice(0,2)}) ${numeros.slice(2,6)}-${numeros.slice(6)}`;
    } else {
      return `(${numeros.slice(0,2)}) ${numeros.slice(2,7)}-${numeros.slice(7,11)}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'telefone') {
      const valorFormatado = formatarTelefone(value);
      setFormData(prev => ({
        ...prev,
        [name]: valorFormatado
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const validarStep1 = () => {
    if (!formData.nome || !formData.telefone) {
      setErro('Nome e telefone são obrigatórios!');
      return false;
    }

    if (formData.nome.length < 3) {
      setErro('Nome deve ter pelo menos 3 caracteres');
      return false;
    }

    const numerosApenas = formData.telefone.replace(/\D/g, '');
    if (numerosApenas.length < 10) {
      setErro('Digite um telefone válido com DDD');
      return false;
    }

    return true;
  };

 const validarStep2 = () => {
    if ( !formData.senha || !formData.confirmarSenha) {
      setErro('Preencha todos os campos!');
      return false;
    }

      

    if (formData.senha.length < 6) {
      setErro('Senha deve ter no mínimo 6 caracteres');
      return false;
    }

    if (formData.senha !== formData.confirmarSenha) {
      setErro('As senhas não conferem');
      return false;
    }

    return true;
  };

  const avancarStep = () => {
    setErro('');
    if (validarStep1()) {
      setStep(2);
    }
  };

  const voltarStep = () => {
    setErro('');
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    if (!validarStep2()) {
      return;
    }

    setLoading(true);

    try {
      const resultado = register(
        formData.nome,
        formData.telefone,
        formData.senha
      );

      if (resultado.success) {
        alert('✅ Cadastro realizado com sucesso!\n\nVocê será redirecionado para fazer login.');
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else {
        setErro(resultado.message);
      }
    } catch (error) {
      setErro('Erro ao realizar cadastro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cadastro-page">
      <div className="cadastro-container">
        {/* Cabeçalho com logo */}
        <div className="cadastro-header">
          <div className="logo-container">
            <div className="logo-circle">
              <img src="/logo.jpeg" alt="Logo" className="logo-image" />
            </div>
            <h1 className="app-title">Sistema de Agendamento</h1>
            <p className="app-subtitle">Cadastre-se para começar</p>
          </div>
        </div>

        {/* Indicador de passos */}
        <div className="step-indicator">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">Dados Pessoais</span>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Credenciais</span>
          </div>
        </div>

        <div className="form-wrapper">
          {erro && (
            <div className="error-alert">
              <span className="error-icon"></span>
              <span className="error-text">{erro}</span>
            </div>
          )}

          {step === 1 ? (
            // Step 1: Dados Pessoais
            <div className="form-step">
              <h2 className="step-title">Informações Pessoais</h2>
              <p className="step-description">Preencha seus dados básicos</p>
              
              <div className="form-group">
                <label htmlFor="nome" className="form-label">
                  Nome Completo
                </label>
                <div className="input-with-icon">
                  <span className="input-icon"></span>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Digite seu nome completo"
                    className="form-input"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="telefone" className="form-label">
                  Telefone
                </label>
                <div className="input-with-icon">
                  <span className="input-icon"></span>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="(00) 00000-0000"
                    className="form-input"
                    maxLength="15"
                    disabled={loading}
                    required
                  />
                </div>
                <small className="input-hint">Será usado para login</small>
              </div>

              <button 
                type="button" 
                className="btn-next"
                onClick={avancarStep}
                disabled={loading}
              >
                Próximo
                <span className="btn-icon">→</span>
              </button>
            </div>
          ) : (
            // Step 2: Credenciais
            <div className="form-step">
              <h2 className="step-title">Crie sua Conta</h2>
              <p className="step-description">Digite sua senha</p>
              
              <div className="form-group">
               
              </div>

              <div className="form-group">
                <label htmlFor="senha" className="form-label">
                  Senha
                </label>
                <div className="input-with-icon">
                  <span className="input-icon">🔒</span>
                  <input
                    type="password"
                    id="senha"
                    name="senha"
                    value={formData.senha}
                    onChange={handleChange}
                    placeholder="Mínimo 6 caracteres"
                    className="form-input"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="confirmarSenha" className="form-label">
                  Confirmar Senha
                </label>
                <div className="input-with-icon">
                  <span className="input-icon">🔒</span>
                  <input
                    type="password"
                    id="confirmarSenha"
                    name="confirmarSenha"
                    value={formData.confirmarSenha}
                    onChange={handleChange}
                    placeholder="Digite a senha novamente"
                    className="form-input"
                    disabled={loading}
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn-back"
                  onClick={voltarStep}
                  disabled={loading}
                >
                  <span className="btn-icon">←</span>
                  Voltar
                </button>
                
                <button 
                  type="submit" 
                  className="btn-submit"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Cadastrando...
                    </>
                  ) : (
                    <>
                      Finalizar Cadastro
                      <span className="btn-icon">✓</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Link para login */}
        <div className="login-link">
          <p>
            Já tem uma conta?{' '}
            <Link to="/" className="link-text">
              Faça login aqui
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cadastro;