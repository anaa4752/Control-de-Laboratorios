import { useState } from 'react';
import apiFetch from '../services/apiFetch';
import { PERIFERICOS } from '../utils/edificios';
import '../css/admin.css';
import '../css/asignacion.css';

const FormularioComputadora = ({pc, setPcEditando, recargar }) => {
  const editando = Boolean(pc);
  const [numeroInventario, setNumeroInventario] = useState(editando ? pc.numeroInventario : '');
  const [laboratorio, setLaboratorio] = useState(editando ? pc.laboratorio : '');
  const [especificaciones, setEspecificaciones] = useState(editando ? pc.especificaciones : '');
  const [perifericos, setPerifericos] = useState(editando && pc.perifericosIncluidos ? pc.perifericosIncluidos : PERIFERICOS);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);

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
      const datos = {
        numeroInventario: numeroInventario.trim(),
        laboratorio: laboratorio.trim(),
        especificaciones: especificaciones.trim(),
        perifericosIncluidos: perifericos,
      };

      if (editando) {
        await apiFetch(`/api/labs/computers/${pc.id}`, 'PATCH', { ...datos });
        setMensaje('Cambios guardados correctamente');
        recargar();
        setTimeout(() => {
          setPcEditando(null);
        }, 1500);
        return;
      }
      
      await apiFetch('/api/labs/computers', 'POST', datos);
      setMensaje(`Computadora ${numeroInventario.trim()} registrada`);
      setNumeroInventario('');
      setEspecificaciones('');
    } catch (err) {
      setError(err.message);
    }
    setEnviando(false);
  };

    const formulario =(
      <form className="admin-formulario" onSubmit={(e) => handleSubmit(e)}>
        <h2>{editando ? 'Editar computadora' : 'Registrar computadora'}</h2>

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

        <button type="submit" className="admin-btn" disabled={enviando}>
          {enviando ? 'Guardando...' : editando ? 'Guardar cambios':'Registrar computadora'}
        </button>

        {editando && (
          <button type="button" className="admin-btn-secundario admin-btn-cancelar" onClick={() => setPcEditando(null)}>
            Cancelar
          </button>
        )}
         {error && <p className="mensaje-error">{error}</p>}
        {mensaje && <p className="mensaje-exito">{mensaje}</p>}
      </form>
  );
  if (editando) {
    return (
      <div className="modal-overlay" role="dialog" aria-modal="true">
        {formulario}
      </div>
    );
  }
  return formulario;
};

export default FormularioComputadora;