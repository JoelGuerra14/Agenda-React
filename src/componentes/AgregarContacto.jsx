import React, { useState } from 'react';

function AgregarContacto({ onGuardar }) {
  
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');

  const handleSubmit = (evento) => {
    evento.preventDefault(); 

    const nuevoContacto = {
      nombre: nombre,
      apellido: apellido,
      telefono: telefono
    };

    onGuardar(nuevoContacto);

    setNombre('');
    setApellido('');
    setTelefono('');
  };

  return (
    <form id="formularioContacto" onSubmit={handleSubmit}>
      <h3>Agregar Nuevo Contacto</h3>
      <div className="grupoInput">
        <input 
          type="text" 
          placeholder="Nombre" 
          required 
          value={nombre} 
          onChange={(e) => setNombre(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Apellido" 
          required 
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
        />
        <input 
          type="tel" 
          placeholder="Teléfono" 
          required 
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />
      </div>
      <button type="submit">Guardar Contacto</button>
    </form>
  );
}

export default AgregarContacto;