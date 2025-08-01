import React from 'react';

const ContactoDetalle = ({ contacto }) => {
  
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
  const obtenerColorAvatar = (nombre) => {
    const colores = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
      '#FECA57', '#FF9FF3', '#54A0FF', '#5F27CD',
      '#00D2D3', '#FF9F43', '#EE5A24', '#0984e3'
    ];
    
    const indice = nombre.charCodeAt(0) % colores.length;
    return colores[indice];
  };

  // Función para copiar al portapapeles
  const copiarAlPortapapeles = (texto, tipo) => {
    navigator.clipboard.writeText(texto).then(() => {
      // Mostrar feedback visual temporal
      const elemento = document.querySelector(`.copy-${tipo}`);
      if (elemento) {
        elemento.textContent = '¡Copiado!';
        setTimeout(() => {
          elemento.textContent = 'Copiar';
        }, 1500);
      }
    }).catch(() => {
      // Fallback para navegadores que no soportan clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = texto;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    });
  };

  // Si no hay contacto seleccionado
  if (!contacto) {
    return (
      <div className="detalle-vacio">
        <div className="icono-seleccionar"></div>
        <h3>Selecciona un contacto</h3>
        <p>Haz clic en un contacto de la lista para ver sus detalles completos</p>
      </div>
    );
  }

  return (
    <div className="contacto-detalle">
      {/* Header con avatar grande */}
      <div className="detalle-header">
        <div 
          className="avatar-grande"
          style={{ backgroundColor: obtenerColorAvatar(contacto.nombre) }}
        >
          {obtenerIniciales(contacto.nombre)}
        </div>
        <h2 className="detalle-nombre">{contacto.nombre}</h2>
      </div>

      {/* Información de contacto */}
      <div className="detalle-info">
        
        {/* Email */}
        <div className="info-grupo">
          <div className="info-label">
            <span className="info-icono"></span>
            Correo Electrónico
          </div>
          <div className="info-valor">
            <span className="info-texto">{contacto.email}</span>
            <button
              className="btn-copiar copy-email"
              onClick={() => copiarAlPortapapeles(contacto.email, 'email')}
              title="Copiar email"
            >
              Copiar
            </button>
          </div>
        </div>

        {/* Teléfono */}
        <div className="info-grupo">
          <div className="info-label">
            <span className="info-icono"></span>
            Teléfono
          </div>
          <div className="info-valor">
            <span className="info-texto">{contacto.telefono}</span>
            <button
              className="btn-copiar copy-telefono"
              onClick={() => copiarAlPortapapeles(contacto.telefono, 'telefono')}
              title="Copiar teléfono"
            >
              Copiar
            </button>
          </div>
          <div className="info-acciones">
            
          </div>
        </div>

        {/* Información adicional */}
        <div className="info-adicional">
          <div className="info-grupo">
            <div className="info-label">
              <span className="info-icono"></span>
              Fecha de creación
            </div>
            <div className="info-valor">
              <span className="info-texto">
                {new Date(contacto.id).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default ContactoDetalle;