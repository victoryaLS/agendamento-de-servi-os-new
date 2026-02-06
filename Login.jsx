import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

const Login = () => {
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const formatarTelefone = (valor) => {
    const numeros = valor.replace(/\D/g, '');
    
    if (numeros.length <= 2) {
      return numeros.replace(/^(\d{0,2})/, '($1');
    } else if (numeros.length <= 6) {
      return numeros.replace(/^(\d{2})(\d{0,4})/, '($1) $2');
    } else if (numeros.length <= 10) {
      return numeros.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else {
      return numeros.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }
  };

  const handleTelefoneChange = (e) => {
    const valorFormatado = formatarTelefone(e.target.value);
    setTelefone(valorFormatado);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');

    if (!telefone || !senha) {
      setErro('Por favor, preencha todos os campos!');
      return;
    }

    const resultado = login(telefone, senha);
    
    if (resultado.success) {
      navigate('/home');
    } else {
      setErro(resultado.message);
      setSenha('');
    }
  };

  return (
    <main className="page_login">
      <div className="logo">
        <img src="/logo.jpeg" alt="Simone Rocha - Nail Designer" />
      </div>

      <div className="login_card">
        <h2>Bem-vinda de volta!</h2>
        <form onSubmit={handleSubmit}>
          <div className="campo">
            <label htmlFor="telefone"><b>Telefone:</b></label>
            <input
              type="tel"
              id="telefone"
              placeholder="(00) 00000-0000"
              value={telefone}
              onChange={handleTelefoneChange}
              maxLength="15"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="senha"><b>Senha:</b></label>
            <input
              type="password"
              id="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          {erro && <div className="erro-message">{erro}</div>}

          <button type="submit">Entrar</button>
        </form>
      </div>

      <div className="cadastro">
        <p className="cadastro_link">
          Não tem uma conta?{' '}
          <Link to="/cadastro">Cadastre-se aqui!</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
