import React from "react";

function Celda({ valor = "", onClick, clickeada = false, vacia = false }) {
  const esVacioVisual = valor === "" || valor === " "; // para mostrar NBSP
  const mostrar = esVacioVisual ? "\u00A0" : valor;

  // Base + variantes según estado
  const base = "border border-2 border-dark-subtle fs-2 fw-bold d-flex align-items-center justify-content-center";
  const variante =
    !clickeada
      ? "bg-secondary-subtle text-dark"     // oculta
      : vacia
      ? "bg-light text-muted"              // revelada y vacía
      : valor === "*"
      ? "bg-danger text-light"             // bomba (si decidís mostrarla)
      : "bg-light text-success";           // revelada con número

  return (
    <button
      onClick={onClick}
      disabled={clickeada}                  // evita re-clicks
      className={`${base} ${variante}`}
      style={{
      width: "100%",
      height: "100%",
      aspectRatio: "1 / 1",
      minWidth: 0,
      minHeight: 0,
      padding: 0
    }}
    >
      {mostrar}
    </button>
  );
}

export default Celda;
