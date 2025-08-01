import React, { useState } from 'react';

const BuscadorContactos = ({ filtro, onCambioFiltro, onNuevoContacto }) => {
  const [inputFocused, setInputFocused] = useState(false);

  // Función para limpiar la búsqueda
  const limpiarBusqueda = () => {
    onCambioFiltro('');
  };

  // Función para manejar el cambio en el input
  const manejarCambio = (e) => {
    onCambioFiltro(e.target.value);
  };

  // Función para manejar teclas especiales
  const manejarTecla = (e) => {
    if (e.key === 'Escape') {
      limpiarBusqueda();
    }
  };

  return (
    <div className="buscador-contactos">
      {/* Barra de búsqueda */}
      <div className="buscador-contenedor">
        <div className={`buscador-input-grupo ${inputFocused ? 'input-focused' : ''}`}>
          <span className="buscador-icono"></span>
          <input
            type="text"
            className="buscador-input"
            placeholder="Buscar por nombre o email..."
            value={filtro}
            onChange={manejarCambio}
            onKeyDown={manejarTecla}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
          />
          {filtro && (
            <button
              className="btn-limpiar"
              onClick={limpiarBusqueda}
              title="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        {/* Botón para agregar nuevo contacto */}
        <button
          className="btn-nuevo-contacto"
          onClick={onNuevoContacto}
          title="Agregar nuevo contacto"
        >
          <span className="btn-icono"></span>
          Agregar Contacto
        </button>
      </div>

      {/* Indicador de resultados de búsqueda */}
      {filtro && (
        <div className="resultado-busqueda">
          <span className="resultado-texto">
            Buscando: "<strong>{filtro}</strong>"
          </span>
          <button
            className="btn-limpiar-texto"
            onClick={limpiarBusqueda}
          >
            Mostrar todos
          </button>
        </div>
      )}

   
      
    </div>
  );
};

export default BuscadorContactos;