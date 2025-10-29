import React, { useState } from "react";

function Professor() {
  const [disponibilidades, setDisponibilidades] = useState([]);
  const [novaDisponibilidade, setNovaDisponibilidade] = useState({
    dia: "",
    turno: "",
  });

  const dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
  const turnos = ["Manhã", "Tarde", "Noite"];

  const adicionarDisponibilidade = () => {
    if (!novaDisponibilidade.dia || !novaDisponibilidade.turno) return;
    setDisponibilidades([
      ...disponibilidades,
      {
        id: Date.now(),
        ...novaDisponibilidade,
      },
    ]);
    setNovaDisponibilidade({ dia: "", turno: "" });
  };

  const removerDisponibilidade = (id) => {
    setDisponibilidades(disponibilidades.filter((item) => item.id !== id));
  };

  return (
    <div className="app-shell" style={{ flexDirection: "column" }}>
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <h2>Painel do Professor</h2>

        <div style={{ display: "flex", gap: 8 }}>
          <select
            className="input"
            value={novaDisponibilidade.dia}
            onChange={(e) =>
              setNovaDisponibilidade({
                ...novaDisponibilidade,
                dia: e.target.value,
              })
            }
          >
            <option value="">Selecione o dia</option>
            {dias.map((dia) => (
              <option key={dia} value={dia}>
                {dia}
              </option>
            ))}
          </select>

          <select
            className="input"
            value={novaDisponibilidade.turno}
            onChange={(e) =>
              setNovaDisponibilidade({
                ...novaDisponibilidade,
                turno: e.target.value,
              })
            }
          >
            <option value="">Selecione o turno</option>
            {turnos.map((turno) => (
              <option key={turno} value={turno}>
                {turno}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn"
          style={{ marginTop: 12, width: "100%" }}
          onClick={adicionarDisponibilidade}
        >
          Adicionar Disponibilidade
        </button>

        <div style={{ marginTop: 20 }}>
          <h3>Minhas Disponibilidades</h3>
          {disponibilidades.length === 0 ? (
            <p>Nenhuma disponibilidade cadastrada.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Dia</th>
                  <th>Turno</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {disponibilidades.map((item) => (
                  <tr key={item.id}>
                    <td>{item.dia}</td>
                    <td>{item.turno}</td>
                    <td>
                      <button
                        className="btn secondary"
                        style={{ padding: "4px 10px", fontSize: "0.8rem" }}
                        onClick={() => removerDisponibilidade(item.id)}
                      >
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Professor;