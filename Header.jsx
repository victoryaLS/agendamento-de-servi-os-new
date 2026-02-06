import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Deseja realmente sair?')) {
      logout();
      navigate('/');
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <span className="frame-text">Frame</span>
        <span className="system-title">📅 Sistema de Agendamento de Serviços</span>
      </div>
      <div className="header-right">
        <span className="welcome-text">
          Olá, <span id="userName">{user?.nome || 'Usuário'}</span>!
        </span>
        <button className="profile-btn">👤</button>
        <button className="logout-btn" onClick={handleLogout}>
          ⎋ Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
