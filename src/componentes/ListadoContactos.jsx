import React, { useState, useMemo } from 'react';

const contactosPorPagina = 10;

function ListadoContactos({ contactos, cargando }) {
  
  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);

  const contactosFiltrados = useMemo(() => {
    const terminoBusqueda = busqueda.toLowerCase();
    
    if (!terminoBusqueda) {
      return contactos;
    }

    return contactos.filter(contacto => {
      const nombreCompleto = `${contacto.nombre} ${contacto.apellido}`.toLowerCase();
      const telefono = contacto.telefono.toLowerCase();
      return nombreCompleto.includes(terminoBusqueda) || telefono.includes(terminoBusqueda);
    });
  }, [contactos, busqueda]); 

  // Paginacion
  const totalPaginas = Math.ceil(contactosFiltrados.length / contactosPorPagina);
  const indiceInicio = (paginaActual - 1) * contactosPorPagina;
  const indiceFinal = indiceInicio + contactosPorPagina;
  const contactosAMostrar = contactosFiltrados.slice(indiceInicio, indiceFinal);

  const handleBusquedaChange = (evento) => {
    setBusqueda(evento.target.value);
    setPaginaActual(1);
  };

  const irPaginaAnterior = () => {
    setPaginaActual(pagina => Math.max(pagina - 1, 1));
  };

  const irPaginaSiguiente = () => {
    setPaginaActual(pagina => Math.min(pagina + 1, totalPaginas));
  };

  return (
    <div className="listaContactos">
      <h2>Contactos Guardados</h2>
      
      <div className="contenedorBusqueda">
        <input 
          type="text" 
          placeholder="Buscar por nombre, apellido o teléfono..."
          value={busqueda}
          onChange={handleBusquedaChange}
        />
      </div>

      <div id="contenedorContactos">

        {cargando && <p>Cargando contactos...</p>}

        {!cargando && contactosAMostrar.length === 0 && (
          <p>No se encontraron contactos.</p>
        )}

        {!cargando && contactosAMostrar.map((contacto) => (
          <div key={contacto.telefono} className="tarjetaContacto"> 
            <p><strong>Nombre:</strong> {contacto.nombre} {contacto.apellido}</p>
            <p><strong>Teléfono:</strong> {contacto.telefono}</p>
          </div>
        ))}
      </div>

      {totalPaginas > 1 && (
        <div id="controlesPaginacion">
          <button onClick={irPaginaAnterior} disabled={paginaActual === 1}>
            Anterior
          </button>
          <span id="infoPagina">
            Página {paginaActual} de {totalPaginas}
          </span>
          <button onClick={irPaginaSiguiente} disabled={paginaActual === totalPaginas}>
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

export default ListadoContactos;