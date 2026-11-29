import { useState } from 'react';
import apiFetch from '../services/apiFetch';
import { tiposEquipo } from '../utils/edificios';
import '../css/admin.css';

const FormularioEquipo = () => {
  const [tipo, setTipo] = useState(tiposEquipo[0]);
  const [numeroSerie, setNumeroSerie] = useState('');
  const [laboratorio, setLaboratorio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');

    // validación de formulario
    if (numeroSerie.trim() === '' || laboratorio.trim() === '') {
      setError('Número de serie y laboratorio son obligatorios');
      return;
    }

    setError('');
    setEnviando(true);
    try {
      await apiFetch('/api/labs/equipment', 'POST', {
        tipo,
        numeroSerie: numeroSerie.trim(),
        laboratorio: laboratorio.trim(),
        descripcion: descripcion.trim(),
      });
      setMensaje(`${tipo} ${numeroSerie.trim()} registrado`);
      setNumeroSerie('');
      setDescripcion('');
    } catch (err) {
      setError(err.message);
    }
    setEnviando(false);
  };

  return (
    <form className="admin-formulario" onSubmit={(e) => handleSubmit(e)}>
      <h2>Registrar equipo</h2>

      <label htmlFor="tipoEquipo">Tipo</label>
      <select id="tipoEquipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
        {tiposEquipo.map((nombre) => (
          <option key={nombre} value={nombre}>{nombre}</option>
        ))}
      </select>

      <label htmlFor="numeroSerie">Número de serie</label>
      <input id="numeroSerie" type="text" value={numeroSerie} onChange={(e) => setNumeroSerie(e.target.value)} />

      <label htmlFor="laboratorioEquipo">Laboratorio</label>
      <input id="laboratorioEquipo" type="text" placeholder="AL01"
        value={laboratorio} onChange={(e) => setLaboratorio(e.target.value)} />
      
      <label htmlFor="descripcionEquipo">Descripción</label>
      <input id="descripcionEquipo" type="text" 
        value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

      {error && <p className="mensaje-error">{error}</p>}
      {mensaje && <p className="mensaje-exito">{mensaje}</p>}

      <button type="submit" className="admin-btn" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Registrar equipo'}
      </button>
    </form>
  );
};

export default FormularioEquipo;
