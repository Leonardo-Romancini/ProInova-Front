import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faPlus, faCheck, faTrash, faPen } from "@fortawesome/free-solid-svg-icons";
import "../components/css/FormularioEstagio.css";
import "../components/css/Home.css";

function FormularioEstagio() {
  const [nomeEstagio, setNomeEstagio] = useState("");
  const [estagios, setEstagios] = useState([]);

  const adicionarEstagio = () => {
    if (!nomeEstagio.trim()) return;

    setEstagios([...estagios, { id: Date.now(), nome: nomeEstagio }]);
    setNomeEstagio("");
  };

  const excluirEstagio = (id) => {
    setEstagios(estagios.filter((e) => e.id !== id));
  };

  return (
    <div className="page-container">

      {/* BOTÃO VOLTAR */}
      <button className="back-btn">
        <FontAwesomeIcon icon={faArrowLeft} /> Voltar
      </button>

      {/* TÍTULO */}
      <h1 className="titulo">ESTÁGIO DE DESENVOLVIMENTO</h1>

      {/* FORM */}
      <div className="form-section">
        <label>Nome do estágio:</label>
        <input
          value={nomeEstagio}
          onChange={(e) => setNomeEstagio(e.target.value)}
          placeholder="Nome do estágio"
        />

        <div className="form-buttons">
          <button className="add-btn">
            <FontAwesomeIcon icon={faPlus} /> Adicionar área de atuação
          </button>

          <button className="save-btn" onClick={adicionarEstagio}>
            <FontAwesomeIcon icon={faCheck} /> Salvar
          </button>
        </div>
      </div>

      {/* LISTA */}
      <h2 className="subtitulo">Estágios Criados</h2>

      <div className="estagios-list">
        {estagios.map((estagio) => (
          <div key={estagio.id} className="estagio-item">
            <input value={estagio.nome} readOnly />

            <div className="icons">
              <button className="edit-btn">
                <FontAwesomeIcon icon={faPen} />
              </button>
              <button className="delete-btn" onClick={() => excluirEstagio(estagio.id)}>
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FormularioEstagio;