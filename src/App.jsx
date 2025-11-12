import React, { useState, useEffect } from 'react';
import AgregarContacto from './componentes/AgregarContacto';
import ListadoContactos from './componentes/ListadoContactos';
import './index.css'; 

const url = 'http://www.raydelto.org/agenda.php';

function App() {

  const [contactos, setContactos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarAgenda();
  }, []); 

  // Funciones para la agenda

  // Cargar contactos de la api
  const cargarAgenda = () => {
    setCargando(true); 
    fetch(url)
      .then(respuesta => respuesta.json())
      .then(data => {
        setContactos(data); 
        setCargando(false);
      })
      .catch(error => {
        console.error('Error al cargar la agenda:', error);
        setCargando(false);
      });
  };

  // Guardar un nuevo contacto
  const handleGuardarContacto = (nuevoContacto) => {
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoContacto)
    })
    .then(respuesta => respuesta.json())
    .then(resultado => {
      console.log('Contacto guardado:', resultado);
      cargarAgenda();
    })
    .catch(error => {
      console.error('Error al guardar el contacto:', error);
    });
  };


  return (
    <div className="contenedor">
      <h1>Agenda de Contactos</h1>

      <AgregarContacto onGuardar={handleGuardarContacto} />

      <ListadoContactos contactos={contactos} cargando={cargando} />
    </div>
  );
}

export default App;