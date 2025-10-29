import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState(null); // { type: 'error'|'success', text: '...' }
  const navigate = useNavigate();

  const handleLogin = () => {
    setMsg(null);
    // regras simples de exemplo (sem backend)
    if (!username || !password) {
      setMsg({ type: 'error', text: 'Preencha usuário e senha.' });
      return;
    }
    if (username === 'admin' && password === '123') {
      setMsg({ type: 'success', text: 'Login realizado. Redirecionando...' });
      setTimeout(() => navigate('/admin'), 600);
    } else if (username === 'prof' && password === '123') {
      setMsg({ type: 'success', text: 'Login realizado. Redirecionando...' });
      setTimeout(() => navigate('/professor'), 600);
    } else {
      setMsg({ type: 'error', text: 'Usuário ou senha incorretos.' });
    }
  };

  return (
    <div className="app-shell">
      <div className="card">
        <h2>Entrar no Sistema</h2>
        <p className="lead">Sistema de Controle de Disponibilidade — UCSAL</p>

        {msg && <div className={`msg ${msg.type === 'error' ? 'error' : 'success'}`}>{msg.text}</div>}

        <div className="form-control">
          <input
            className="input"
            placeholder="Usuário (admin / prof)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-control">
          <input
            className="input"
            type="password"
            placeholder="Senha (123)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div style={{ marginTop: 6 }}>
          <button className="btn" onClick={handleLogin}>Entrar</button>
        </div>
      </div>
    </div>
  );
}

export default Login;