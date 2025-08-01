import React, { useState, useEffect } from 'react';

const FormularioContacto = ({ contacto, contactosExistentes, onGuardar, onCancelar }) => {
  // Estado del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: ''
  });

  // Estado de errores de validación
  const [errores, setErrores] = useState({});

  // Estado para controlar si el botón debe estar habilitado
  const [formValido, setFormValido] = useState(false);

  // Cargar datos del contacto si estamos editando
  useEffect(() => {
    if (contacto) {
      setFormData({
        nombre: contacto.nombre || '',
        email: contacto.email || '',
        telefono: contacto.telefono || ''
      });
    } else {
      setFormData({
        nombre: '',
        email: '',
        telefono: ''
      });
    }
  }, [contacto]);

  // Validar formulario cada vez que cambie formData
  useEffect(() => {
    validarFormulario();
  }, [formData]);

  // Función para manejar cambios en los inputs
  const manejarCambio = (campo, valor) => {
    setFormData(prev => ({
      ...prev,
      [campo]: valor
    }));

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errores[campo]) {
      setErrores(prev => ({
        ...prev,
        [campo]: ''
      }));
    }
  };

  // Función de validación
  const validarFormulario = () => {
    const nuevosErrores = {};

    // Validar nombre
    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    }

    // Validar email
    if (!formData.email.trim()) {
      nuevosErrores.email = 'El email es obligatorio';
    } else {
      // Validar formato de email
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexEmail.test(formData.email)) {
        nuevosErrores.email = 'El formato del email no es válido';
      } else {
        // Validar duplicados (solo si no estamos editando o si el email cambió)
        const emailExiste = contactosExistentes.some(c => 
          c.email.toLowerCase() === formData.email.toLowerCase() && 
          (!contacto || c.id !== contacto.id)
        );
        if (emailExiste) {
          nuevosErrores.email = 'Ya existe un contacto con este email';
        }
      }
    }

    // Validar teléfono
    if (!formData.telefono.trim()) {
      nuevosErrores.telefono = 'El teléfono es obligatorio';
    }

    setErrores(nuevosErrores);

    // Determinar si el formulario es válido
    const esValido = Object.keys(nuevosErrores).length === 0 && 
                     formData.nombre.trim() && 
                     formData.email.trim() && 
                     formData.telefono.trim();
    
    setFormValido(esValido);
  };

  // Función para manejar el envío del formulario
  const manejarSubmit = () => {
    if (formValido) {
      const contactoFinal = contacto 
        ? { ...formData, id: contacto.id }
        : formData;
      
      onGuardar(contactoFinal);
    }
  };

  // Función para manejar tecla Enter
  const manejarTecla = (e) => {
    if (e.key === 'Enter' && formValido) {
      manejarSubmit();
    }
    if (e.key === 'Escape') {
      onCancelar();
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
        <div className="formulario-header">
          <h2>{contacto ? 'Editar Contacto' : 'Nuevo Contacto'}</h2>
          <button className="btn-cerrar" onClick={onCancelar}>
            ✕
          </button>
        </div>

        <div className="formulario-body">
          {/* Campo Nombre */}
          <div className="campo-grupo">
            <label htmlFor="nombre">Nombre *</label>
            <input
              id="nombre"
              type="text"
              value={formData.nombre}
              onChange={(e) => manejarCambio('nombre', e.target.value)}
              onKeyDown={manejarTecla}
              className={errores.nombre ? 'input-error' : ''}
              placeholder="Ingresa el nombre completo"
              autoFocus
            />
            {errores.nombre && (
              <span className="mensaje-error">{errores.nombre}</span>
            )}
          </div>

          {/* Campo Email */}
          <div className="campo-grupo">
            <label htmlFor="email">Correo Electrónico *</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => manejarCambio('email', e.target.value)}
              onKeyDown={manejarTecla}
              className={errores.email ? 'input-error' : ''}
              placeholder="ejemplo@correo.com"
            />
            {errores.email && (
              <span className="mensaje-error">{errores.email}</span>
            )}
          </div>

          {/* Campo Teléfono */}
          <div className="campo-grupo">
            <label htmlFor="telefono">Teléfono *</label>
            <input
              id="telefono"
              type="tel"
              value={formData.telefono}
              onChange={(e) => manejarCambio('telefono', e.target.value)}
              onKeyDown={manejarTecla}
              className={errores.telefono ? 'input-error' : ''}
              placeholder="+57 300 123 4567"
            />
            {errores.telefono && (
              <span className="mensaje-error">{errores.telefono}</span>
            )}
          </div>
        </div>

        <div className="formulario-footer">
          <button
            type="button"
            className="btn btn-cancelar"
            onClick={onCancelar}
          >
            Cancelar
          </button>
          <button
            type="button"
            className={`btn btn-guardar ${!formValido ? 'btn-deshabilitado' : ''}`}
            onClick={manejarSubmit}
            disabled={!formValido}
          >
            {contacto ? 'Actualizar' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormularioContacto;