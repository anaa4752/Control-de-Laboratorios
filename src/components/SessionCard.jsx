import { useState } from 'react';
import apiFetch from '../services/apiFetch';
import { calcularTiempo } from '../utils/tiempo';
import '../css/sesion.css';

// Una tarjeta por cada equipo que el usuario tiene asignado
const TarjetaSesion = ({ asignacion, recargar }) => {
  const [reporteFalla, setReporteFalla] = useState(false);
  const [descripcionFalla, setDescripcionFalla] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Tiempo que lleva con el equipo y si ya pasó de las horas estimadas
  const tiempo = calcularTiempo(asignacion.inicio,null, asignacion.finEstimado);

  const handleRelease = async () => {
    // si realiza un reporte, la descripción es obligatoria
    if (reporteFalla && descripcionFalla.trim() === '') {
      setError('Describe la falla del equipo');
      return;
    }

    setError('');
    setEnviando(true);
    try {
      await apiFetch(`/api/labs/assignments/${asignacion.assignmentId}/release`, 'PATCH', {
        reporteFalla,
        descripcionFalla: reporteFalla ? descripcionFalla.trim() : '',
      });
      recargar(); // la tarjeta desaparece porque la asignación ya no está ASIGNADA
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <article className="sesion-tarjeta">
      <h2 className="sesion-pc">{asignacion.pc}</h2>
      <p>Laboratorio: {asignacion.laboratorio}</p>
      {asignacion.materia && <p>Materia: {asignacion.materia}</p>}
      {asignacion.inicio && <p>Inicio: {new Date(asignacion.inicio).toLocaleString()}</p>}
      {asignacion.horasUso && <p>Horas estimadas: {asignacion.horasUso}</p>}
      {asignacion.finEstimado && <p>Debe terminar: {new Date(asignacion.finEstimado).toLocaleString()}</p>}
      {asignacion.inicio && <p>Duracion: {tiempo.texto}</p>}
      {tiempo.excedido && (
        <p className="sesion-excedido">Tiempo excedido: libera el equipo si ya terminaste.</p>
      )}

      <label className="sesion-check">
        <input
          type="checkbox"
          checked={reporteFalla}
          onChange={(e) => setReporteFalla(e.target.checked)}
        />
        Reportar falla del equipo
      </label>

      {/* El campo de descripción solo aparece si marcó el checkbox */}
      {reporteFalla && (
        <>
          <label htmlFor={`falla-${asignacion.assignmentId}`}>Descripción de la falla</label>
          <textarea
            id={`falla-${asignacion.assignmentId}`}
            rows="3"
            value={descripcionFalla}
            onChange={(e) => setDescripcionFalla(e.target.value)}
          />
        </>
      )}

      {error && <p className="mensaje-error">{error}</p>}

      <button className="sesion-btn" onClick={handleRelease} disabled={enviando}>
        {enviando ? 'Liberando...' : 'Liberar equipo'}
      </button>
    </article>
  );
};

export default TarjetaSesion;