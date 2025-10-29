import React from 'react';
import { Link } from 'react-router-dom';

function Professor() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Painel do Professor</h1>
      <nav style={{ marginTop: 20 }}>
        <Link to="/">Logout</Link>
      </nav>
    </div>
  );
}

export default Professor;