import { useState } from "react";
import dados from "./data/multiplicacoes.json";
import "./App.css";
import { useEffect } from "react";

function App() {
  const [tipo, setTipo] = useState(null);
  const [conta, setConta] = useState(null);
  const [mostrarResposta, setMostrarResposta] = useState(false);

  useEffect(() => {
  function handleKeyDown(event) {
    if (event.code === "Space") {
      event.preventDefault(); // evita scroll da página
      sortear();
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [tipo]);

  function sortear() {
    if (!tipo) {
      alert("Escolha o tipo de multiplicação primeiro!");
      return;
    }

    const lista = dados[tipo];
    const indice = Math.floor(Math.random() * lista.length);
    const numero = lista[indice];

    const contaFormatada = `${numero} x ${tipo}`;
    const resultado = Number((numero * tipo).toFixed(3));

    setConta({
      texto: contaFormatada,
      resultado: resultado
    });

    setMostrarResposta(false);
  }

  return (
    <div className="container">
      <h1>🎯 Desafio da Multiplicação</h1>

      {/* Seleção do tipo */}
      <div className="selecao">
        <h2>Escolha o desafio:</h2>
        <button onClick={() => setTipo(10)}>x10</button>
        <button onClick={() => setTipo(100)}>x100</button>
        <button onClick={() => setTipo(1000)}>x1000</button>
      </div>

      {/* Mostrar tipo escolhido */}
      {tipo && (
        <div className="tipo-escolhido">
          <p>Multiplicação por: <strong>{tipo}</strong></p>
        </div>
      )}

      {/* Botão de sorteio */}
      <button className="sortear" onClick={sortear}>
        🎲 Sortear
      </button>

      {/* Exibição da conta */}
      {conta && (
        <div className="conta">
          <h2>{conta.texto}</h2>
        </div>
      )}

      {/* Mostrar resposta */}
      {conta && (
        <button
          className="mostrar"
          onClick={() => setMostrarResposta(true)}
        >
          👀 Mostrar Resposta
        </button>
      )}

      {/* Resposta */}
      {mostrarResposta && (
        <div className="resposta">
          <h2>Resposta: {conta.resultado}</h2>
        </div>
      )}

      {/* Novo desafio */}
      {conta && (
        <button
          className="novo"
          onClick={() => {
            setConta(null);
            setMostrarResposta(false);
          }}
        >
          🔁 Novo Desafio
        </button>
      )}
    </div>
  );
}

export default App;