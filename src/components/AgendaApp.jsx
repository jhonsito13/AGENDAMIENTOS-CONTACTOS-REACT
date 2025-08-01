import React, { useState, useEffect } from 'react';
import FormularioContacto from './FormularioContacto';
import ListaContactos from './ListaContactos';
import ContactoDetalle from './ContactoDetalle';
import BuscadorContactos from './BuscadorContactos';

const AgendaApp = () => {
  // Estado global - lista de contactos
  const [contactos, setContactos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [contactoEditando, setContactoEditando] = useState(null);
  const [contactoSeleccionado, setContactoSeleccionado] = useState(null);
  const [filtroTexto, setFiltroTexto] = useState('');

  // Cargar contactos desde localStorage al iniciar
  useEffect(() => {
    const contactosGuardados = localStorage.getItem('contactosAgenda');
    if (contactosGuardados) {
      setContactos(JSON.parse(contactosGuardados));
    }
  }, []);

  // Guardar contactos en localStorage cada vez que cambie el estado
  useEffect(() => {
    localStorage.setItem('contactosAgenda', JSON.stringify(contactos));
  }, [contactos]);

  // Función para agregar nuevo contacto
  const agregarContacto = (nuevoContacto) => {
    const contactoConId = {
      ...nuevoContacto,
      id: Date.now() // ID único basado en timestamp
    };
    setContactos(prevContactos => [...prevContactos, contactoConId]);
    setMostrarFormulario(false);
  };

  // Función para actualizar contacto existente
  const actualizarContacto = (contactoActualizado) => {
    setContactos(prevContactos =>
      prevContactos.map(contacto =>
        contacto.id === contactoActualizado.id ? contactoActualizado : contacto
      )
    );
    setContactoEditando(null);
    setMostrarFormulario(false);
    
    // Actualizar contacto seleccionado si es el mismo
    if (contactoSeleccionado && contactoSeleccionado.id === contactoActualizado.id) {
      setContactoSeleccionado(contactoActualizado);
    }
  };

  // Función para eliminar contacto
  const eliminarContacto = (id) => {
    setContactos(prevContactos => prevContactos.filter(contacto => contacto.id !== id));
    
    // Si el contacto eliminado estaba seleccionado, deseleccionar
    if (contactoSeleccionado && contactoSeleccionado.id === id) {
      setContactoSeleccionado(null);
    }
  };

  // Función para iniciar edición de contacto
  const iniciarEdicion = (contacto) => {
    setContactoEditando(contacto);
    setMostrarFormulario(true);
  };

  // Función para cancelar formulario
  const cancelarFormulario = () => {
    setMostrarFormulario(false);
    setContactoEditando(null);
  };

  // Función para mostrar formulario de nuevo contacto
  const mostrarNuevoContacto = () => {
    setContactoEditando(null);
    setMostrarFormulario(true);
  };

  // Función para seleccionar contacto
  const seleccionarContacto = (contacto) => {
    setContactoSeleccionado(contacto);
  };

  // Función para filtrar contactos
  const actualizarFiltro = (texto) => {
    setFiltroTexto(texto);
  };

  // Filtrar contactos por nombre o email
  const contactosFiltrados = contactos.filter(contacto =>
    contacto.nombre.toLowerCase().includes(filtroTexto.toLowerCase()) ||
    contacto.email.toLowerCase().includes(filtroTexto.toLowerCase())
  );

  return (
    <div className="agenda-app">
      <header className="agenda-header">
        <h1> Agenda de Contactos</h1>
        <p>Gestiona tus contactos de manera eficiente</p>
      </header>

      <div className="agenda-container">
        {/* Panel izquierdo - Lista y búsqueda */}
        <div className="panel-izquierdo">
          <BuscadorContactos
            filtro={filtroTexto}
            onCambioFiltro={actualizarFiltro}
            onNuevoContacto={mostrarNuevoContacto}
          />
          
          <ListaContactos
            contactos={contactosFiltrados}
            onSeleccionar={seleccionarContacto}
            onEditar={iniciarEdicion}
            onEliminar={eliminarContacto}
            contactoSeleccionado={contactoSeleccionado}
          />
        </div>

        {/* Panel derecho - Detalle del contacto */}
        <div className="panel-derecho">
          <ContactoDetalle
            contacto={contactoSeleccionado}
          />
        </div>
      </div>

      {/* Modal del formulario */}
      {mostrarFormulario && (
        <FormularioContacto
          contacto={contactoEditando}
          contactosExistentes={contactos}
          onGuardar={contactoEditando ? actualizarContacto : agregarContacto}
          onCancelar={cancelarFormulario}
        />
      )}
    </div>
  );
};

export default AgendaApp;