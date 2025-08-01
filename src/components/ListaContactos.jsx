import React from 'react';

const ListaContactos = ({ 
  contactos, 
  onSeleccionar, 
  onEditar, 
  onEliminar, 
  contactoSeleccionado 
}) => {
  
  // Función para obtener las iniciales del nombre
  const obtenerIniciales = (nombre) => {
    return nombre
      .split(' ')
      .map(palabra => palabra.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  // Función para generar color del avatar basado en el nombre

    
    

  // Función para confirmar eliminación
  const confirmarEliminacion = (contacto) => {
    const confirmacion = window.confirm(
      `¿Estás seguro de que quieres eliminar a ${contacto.nombre}?`
    );
    if (confirmacion) {
      onEliminar(contacto.id);
    }
  };

  if (contactos.length === 0) {
    return (
      <div className="lista-vacia">
        <div className="icono-vacio"></div>
        <h3>No hay contactos</h3>
        <p>Agrega tu primer contacto para comenzar</p>
      </div>
    );
  }

  return (
    <div className="lista-contactos">
      <div className="lista-header">
        <h3>Contactos ({contactos.length})</h3>
      </div>
      
      <div className="contactos-container">
        {contactos.map((contacto) => (
          <div
            key={contacto.id}
            className={`contacto-item ${
              contactoSeleccionado && contactoSeleccionado.id === contacto.id 
                ? 'contacto-seleccionado' 
                : ''
            }`}
            onClick={() => onSeleccionar(contacto)}
          >
         

            {/* Información del contacto */}
            <div className="contacto-info">
              <div className="contacto-nombre">{contacto.nombre}</div>
              <div className="contacto-email">{contacto.email}</div>
              <div className="contacto-telefono">{contacto.telefono}</div>
            </div>

            {/* Botones de acción */}
            <div className="contacto-acciones">
              <button
                className="btn-accion btn-editar"
                onClick={(e) => {
                  e.stopPropagation();
                  onEditar(contacto);
                }}
                title="Editar contacto"
              >
                Editar
              </button>
              <button
                className="btn-accion btn-eliminar"
                onClick={(e) => {
                  e.stopPropagation();
                  confirmarEliminacion(contacto);
                }}
                title="Eliminar contacto"
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListaContactos;