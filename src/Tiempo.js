// Tiempo.js
import { useState, useEffect } from 'react';

export default function Tiempo({ running = false, startTrigger = 0 }) {
  const [seconds, setSeconds] = useState(0);

  // Arranca/detiene el cronómetro según "running"
  useEffect(() => {
    if (!running) return; // no crees el intervalo si no está corriendo

    const id = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Limpieza: si deja de correr o se desmonta, se apaga el intervalo
    return () => clearInterval(id);
  }, [running]);

  // Cada vez que cambie startTrigger, reseteamos el tiempo
  useEffect(() => {
    setSeconds(0);
  }, [startTrigger]);

  return (
    <div className='lcdText text-danger pe-2 m-2 borderInsideS' style={{ width: 54 }}>
      {String(seconds).padStart(2, '0')}
    </div>
  );
}
