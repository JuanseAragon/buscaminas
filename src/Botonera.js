import React from 'react';

function Botonera({ jugando, btnComenzar, terminarPartida }) {
  return (
    <div>
      {!jugando && (
        <button className="btn btn-outline-secondary mt-2" onClick={btnComenzar}>
          COMIENZA LA PARTIDA
        </button>
      )}
      {jugando && (
        <button className="btn btn-outline-secondary mt-2" onClick={terminarPartida}>
          TERMINA LA PARTIDA
        </button>
      )}
    </div>
  );
}

export default Botonera;