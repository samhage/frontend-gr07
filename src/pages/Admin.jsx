import React from 'react';
import { Link } from 'react-router-dom';

function Admin() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Painel do Administrador</h1>
      <nav style={{ marginTop: 20 }}>
        <Link to="/">Logout</Link>
        <br />
        <Link to="/admin/escolas">Cadastrar Escolas</Link>
      </nav>
    </div>
  );
}

export default Admin;