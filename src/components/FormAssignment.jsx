import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import apiFetch from '../services/apiFetch';
import '../css/asignacion.css';

const FormularioAsignacion = ({ pc, setPcSeleccionada, recargar }) => {
  const { usuario } = useContext(AuthContext);
  const [materia, setMateria] = useState('');
  const [horasUso, setHorasUso] = useState(2);
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleCancelar = () => {
    setPcSeleccionada(null); // cierra el modal
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validación de formulario
    if (materia.trim() === '' || Number(horasUso) < 1) {
      setError('Escribe la materia y las horas de uso');
      return;
    }

    setError('');
    setEnviando(true);
    try {
      await apiFetch('/api/labs/assignments', 'POST', {
        computerId: pc.id,
        userId: usuario.id,
        materia: materia.trim(),
        horasUso: Number(horasUso),
      });
      setPcSeleccionada(null);
      recargar(); // vuelve a pedir las PC para ver el nuevo estatus
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <form className="modal-contenido" onSubmit={(e) => handleSubmit(e)}>
        <h2>Asignar equipo</h2>
        <p className="modal-pc">{pc.numeroInventario} · {pc.especificaciones}</p>

        <label htmlFor="materia">Materia</label>
        <input
          id="materia"
          type="text"
          placeholder="Desarrollo Web"
          value={materia}
          onChange={(e) => setMateria(e.target.value)}
        />

        <label htmlFor="horasUso">Horas estimadas de uso</label>
        <input
          id="horasUso"
          type="number"
          min="1"
          max="8"
          value={horasUso}
          onChange={(e) => setHorasUso(e.target.value)}
        />

        {error && <p className="mensaje-error">{error}</p>}

        <div className="modal-botones">
          <button type="button" className="btn-secundario" onClick={handleCancelar}>Cancelar</button>
          <button type="submit" className="btn-principal" disabled={enviando}>
            {enviando ? 'Asignando...' : 'Confirmar asignación'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormularioAsignacion;