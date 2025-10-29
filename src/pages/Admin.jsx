import React, { useState } from "react";

function Admin() {
  const [aba, setAba] = useState("professores");
  const [dados, setDados] = useState({
    escolas: [],
    professores: [],
    disciplinas: [],
    horarios: [],
  });
  const [novo, setNovo] = useState("");

  const adicionarItem = () => {
    if (!novo.trim()) return;
    setDados({
      ...dados,
      [aba]: [...dados[aba], { id: Date.now(), nome: novo }],
    });
    setNovo("");
  };

  const removerItem = (id) => {
    setDados({
      ...dados,
      [aba]: dados[aba].filter((item) => item.id !== id),
    });
  };

  const renderTabela = () => (
    <table className="table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {dados[aba].length === 0 ? (
          <tr>
            <td colSpan="2">Nenhum registro encontrado.</td>
          </tr>
        ) : (
          dados[aba].map((item) => (
            <tr key={item.id}>
              <td>{item.nome}</td>
              <td>
                <button
                  className="btn secondary"
                  style={{ padding: "4px 10px", fontSize: "0.8rem" }}
                  onClick={() => removerItem(item.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );

  return (
    <div className="app-shell" style={{ flexDirection: "column" }}>
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: "800px",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <h2>Painel do Administrador</h2>

        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {["escolas", "professores", "disciplinas", "horarios"].map((tab) => (
            <button
              key={tab}
              className={`btn ${aba === tab ? "" : "secondary"}`}
              style={{ flex: 1 }}
              onClick={() => setAba(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 12 }}>
          <input
            className="input"
            placeholder={`Novo ${aba.slice(0, -1)}...`}
            value={novo}
            onChange={(e) => setNovo(e.target.value)}
          />
          <button
            className="btn"
            style={{ marginTop: 8, width: "100%" }}
            onClick={adicionarItem}
          >
            Adicionar
          </button>
        </div>

        <div style={{ marginTop: 16 }}>{renderTabela()}</div>
      </div>
    </div>
  );
}

export default Admin;