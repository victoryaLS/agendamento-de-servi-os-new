import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // remove tudo que não for número do telefone
  const normalizarTelefone = (t) => (t || "").replace(/\D/g, "");

  useEffect(() => {
    const usuarioLogado = localStorage.getItem("usuarioLogado");
    const nome = localStorage.getItem("nome");
    const telefone = localStorage.getItem("telefone");
   

    if (usuarioLogado && nome && telefone) {
      setUser({ nome, telefone,});
    }
  }, []);

  const login = (telefone, senha) => {
    const telefoneSalvo = localStorage.getItem("telefone");
    const senhaSalva = localStorage.getItem("senha");
    const nome = localStorage.getItem("nome");
  

    if (!telefoneSalvo || !senhaSalva) {
      return { success: false, message: "Usuário não cadastrado!" };
    }

    const telDigitado = normalizarTelefone(telefone);
    const telSalvo = normalizarTelefone(telefoneSalvo);

    if (telDigitado === telSalvo && senha === senhaSalva) {
      const userData = { nome, telefone: telefoneSalvo };
      setUser(userData);
      localStorage.setItem("usuarioLogado", "true");
      localStorage.setItem("nomeUsuario", nome);
      return { success: true };
    }

    return { success: false, message: "Telefone ou senha incorretos!" };
  };

  const register = (nome, telefone, senha) => {
    const telefoneExistente = localStorage.getItem("telefone");

    if (
      telefoneExistente &&
      normalizarTelefone(telefoneExistente) === normalizarTelefone(telefone)
    ) {
      return {
        success: false,
        message: "Já existe um usuário cadastrado com este telefone!",
      };
    }

    localStorage.setItem("nome", nome);
    localStorage.setItem("telefone", telefone);
  
    localStorage.setItem("senha", senha);

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("nomeUsuario");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

