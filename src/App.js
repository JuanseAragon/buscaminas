// App.js
import logo from './logo.svg';
import { useState, useRef } from 'react';
import './App.css';
import Celda from './Celda';
import Tiempo from './Tiempo';
import Botonera from './Botonera';
import { useEffect } from 'react';

// Puedes colocar esta función fuera del componente App
function generarValores(tamano) {
  const totalCeldas = tamano;
  const minBombas = Math.floor(tamano / 5);
  const maxBombas = Math.floor(tamano / 4) + 3;
  const numBombas = Math.floor(Math.random() * (maxBombas - minBombas + 1)) + minBombas;

  // Crear array con bombas y espacios
  const valores = Array(numBombas).fill("*").concat(Array(totalCeldas - numBombas).fill(" "));
  
  // Mezclar el array aleatoriamente
  for (let i = valores.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [valores[i], valores[j]] = [valores[j], valores[i]];
  }
  return valores;
}

function calcularAdyacentes(valores, tamano) {
  const totalCeldas = tamano;
  const filas = Math.sqrt(tamano);
  const columnas = filas;
  const resultado = valores.slice();

  const getIndex = (fila, columna) => fila * columnas + columna;

  for (let i = 0; i < totalCeldas; i++) {
    if (valores[i] === "*") continue;

    const fila = Math.floor(i / columnas);
    const columna = i % columnas;
    let bombas = 0;

    // Recorre las 8 posiciones adyacentes
    for (let df = -1; df <= 1; df++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (df === 0 && dc === 0) continue;
        const nf = fila + df;
        const nc = columna + dc;
        if (nf >= 0 && nf < filas && nc >= 0 && nc < columnas) {
          const idx = getIndex(nf, nc);
          if (valores[idx] === "*") bombas++;
        }
      }
    }
    resultado[i] = bombas === 0 ? " " : bombas.toString();
  }
  return resultado;
}

//Funcion principal del componente App
function App() {
  const [tamanoTablero, setTamanoTablero] = useState(5);
  const tamano = tamanoTablero * tamanoTablero;
  const [jugando, setJugando] = useState(false);
  const [startTrigger, setStartTrigger] = useState(0); // para resetear Tiempo
  const [puntos, setPuntos] = useState(0);
  const [valores, setValores] = useState(Array(tamano).fill(" "));
  const [clickeadas, setClickeadas] = useState(Array(tamano).fill(false));
  const [textoDeJuego, setTextoDeJuego] = useState("¡Haz clic en una celda!");
  
  useEffect(() => {
  // cada vez que cambie el tamaño, preparo arrays nuevos vacíos
  setValores(Array(tamano).fill(" "));
  setClickeadas(Array(tamano).fill(false));
  setMapaValores(Array(tamano).fill(" "));
  setJugando(false);           // opcional: bloquear jugadas con tamaño cambiado
  setTextoDeJuego("Elegí COMENZAR para jugar.");
}, [tamano]); // podés poner [tamanoTablero], pero [tamano] también sirve

  const [mapaValores, setMapaValores] = useState(Array(tamano).fill(" "));
  const celdas = mapaValores.map((item, index) =>
    <div className="col-auto p-0" key={index}>
      <Celda
        valor={item}
        onClick={() => mostrarValor(index)}
        clickeada={clickeadas[index]}
        vacia={valores[index] === " " && clickeadas[index]}
    />
    </div>
  );

  const btnComenzar = () => {
    // Genera bombas y calcula adyacentes
    const nuevoTamano = document.getElementById("tamano").value;
    setTamanoTablero(nuevoTamano);
    setTextoDeJuego("¡Haz clic en una celda!");
    const bombas = generarValores(tamano);
    const tablero = calcularAdyacentes(bombas, tamano);
    setValores(tablero);
    // Reiniciar tablero
    setClickeadas(Array(tamano).fill(false));
    setMapaValores(Array(tamano).fill(" "));
    setJugando(true);
    setStartTrigger(c => c + 1);
    setPuntos(0);
  };


  const terminarPartida = () => {
    setJugando(false);
  };

  const mostrarValor = (index) => {
  if (!jugando) return;
  if (clickeadas[index]) return;

  if (valores[index] === "*") {
    // Revela todos los valores al perder
    setMapaValores(valores);
    setClickeadas(Array(tamano).fill(true));
    terminarPartida();
    setTextoDeJuego("¡Has perdido!");
    return;
  } else {
    setPuntos(p => p + 1);
  }

  const nuevoMapa = mapaValores.slice();
  nuevoMapa[index] = valores[index];
  setMapaValores(nuevoMapa);

  const nuevasClickeadas = clickeadas.slice();
  nuevasClickeadas[index] = true;
  setClickeadas(nuevasClickeadas);

  console.log(`Celda ${index} clickeada, valor: ${valores[index]}`);
};

  return (
    <div className="container text-center" style={{ width: 340 }}>
      <div className="grid bg-body-secondary py-2 px-4 borderOutSide m-0">
        <div className="row bg-body-secondary borderInside ">
          <div className="d-flex flex-wrap justify-content-around">
            <div className="lcdText text-danger pe-2 m-2 borderInsideS">{puntos}</div>
            <div className="align-self-center m-2 borderInsideS">
              <img src="acierto.png" alt="Foto" style={{ width: 50 }} />
            </div>

            {/* ⬇️ Reemplazamos el "00" fijo por el componente Tiempo controlado */}
            <Tiempo running={jugando} startTrigger={startTrigger} />
          </div>
        </div>

        <div className="row borderInside bg-body-secondary text-center justify-content-center">
          <div className="col my- p-0">
            <div
              className="tablero-grid"
              style={{
                gridTemplateColumns: `repeat(${tamanoTablero}, 1fr)`,
                gridAutoRows: "1fr",
                width: "100%",
                maxWidth: 500, // opcional, para limitar el tamaño máximo
                margin: "0 auto"
              }}
              >
              {celdas}
            </div>
          </div>
        </div>
      </div>

      <div>
        <Botonera
          jugando={jugando}
          btnComenzar={btnComenzar}
          terminarPartida={terminarPartida}
      />
      </div>
      <p className="text-center mt-2">
        {textoDeJuego}
      </p>
      <div>
        <label htmlFor="tamano">Selecciona el tamaño del tablero:</label>
        <select className='form-select' id="tamano">
          <option value="5" >5x5</option>
          <option value="4">4x4</option>
          <option value="3">3x3</option>
        </select>
      </div>
    </div>
  );
}

export default App;
