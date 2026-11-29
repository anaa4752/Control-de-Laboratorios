import { useState } from 'react';
import apiFetch from '../services/apiFetch';
import { PERIFERICOS } from '../utils/edificios';
import '../css/admin.css';

const FormularioComputadora = () => {
  const [numeroInventario, setNumeroInventario] = useState('');
  const [laboratorio, setLaboratorio] = useState('');
  const [especificaciones, setEspecificaciones] = useState('');
  const [perifericos, setPerifericos] = useState(PERIFERICOS); // todos marcados al inicio
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Marca o desmarca un periférico de la lista
  const handleCheck = (nombre) => {
    if (perifericos.includes(nombre)) {
      setPerifericos(perifericos.filter((p) => p !== nombre));
    } else {
      setPerifericos([...perifericos, nombre]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');

    // validación de formulario
    if (numeroInventario.trim() === '' || laboratorio.trim() === '' || especificaciones.trim() === '') {
      setError('Inventario, laboratorio y especificaciones son obligatorios');
      return;
    }

    setError('');
    setEnviando(true);
    try {
      await apiFetch('/api/labs/computers', 'POST', {
        numeroInventario: numeroInventario.trim(),
        laboratorio: laboratorio.trim(),
        especificaciones: especificaciones.trim(),
        perifericosIncluidos: perifericos,
      });
      setMensaje(`Computadora ${numeroInventario.trim()} registrada`);
      setNumeroInventario('');
      setEspecificaciones('');
    } catch (err) {
      setError(err.message);
    }
    setEnviando(false);
  };

  return (
    <form className="admin-formulario" onSubmit={(e) => handleSubmit(e)}>
      <h2>Registrar computadora</h2>

      <label htmlFor="numeroInventario">Número de inventario</label>
      <input id="numeroInventario" type="text" placeholder="UTR-PC-25"
        value={numeroInventario} onChange={(e) => setNumeroInventario(e.target.value)} />

      <label htmlFor="laboratorioPc">Laboratorio</label>
      <input id="laboratorioPc" type="text" placeholder="AL01"
        value={laboratorio} onChange={(e) => setLaboratorio(e.target.value)} />

      <label htmlFor="especificaciones">Especificaciones</label>
      <input id="especificaciones" type="text" placeholder="Core i7, 16GB RAM"
        value={especificaciones} onChange={(e) => setEspecificaciones(e.target.value)} />

      <fieldset className="admin-perifericos">
        <legend>Periféricos incluidos</legend>
        {PERIFERICOS.map((nombre) => (
          <label key={nombre} className="admin-check">
            <input type="checkbox" checked={perifericos.includes(nombre)} onChange={() => handleCheck(nombre)} />
            {nombre}
          </label>
        ))}
      </fieldset>

      {error && <p className="mensaje-error">{error}</p>}
      {mensaje && <p className="mensaje-exito">{mensaje}</p>}

      <button type="submit" className="admin-btn" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Registrar computadora'}
      </button>
    </form>
  );
};

export default FormularioComputadora;