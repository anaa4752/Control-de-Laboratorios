import { useState, useEffect } from 'react';
import apiFetch from '../services/apiFetch';
import { calcularTiempo } from '../utils/tiempo';
import '../css/tabla.css';
import '../css/admin.css';

const MonitorAsignaciones = () => {
  const [asignaciones, setAsignaciones] = useState([]);
  const [vista, setVista] = useState('ACTIVAS');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarAsignaciones = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/assignments');
      setAsignaciones(datos);
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // Carga inicial al abrir la sección
  useEffect(() => {
    cargarAsignaciones();
  }, []);

  const handleVista = (nuevaVista) => {
    setVista(nuevaVista);
  };

  // Fecha y hora de inicio en horario local
  const formatearFecha = (fecha) => {
    if (!fecha) return '—';
    return new Date(fecha).toLocaleString();
  };

  const totalActivas = asignaciones.filter((a) => a.estatus === 'ASIGNADA').length;

  let asignacionesMostradas = asignaciones;
  if (vista === 'ACTIVAS') {
    asignacionesMostradas = asignaciones.filter((a) => a.estatus === 'ASIGNADA');
  }

  // Liberación forzada por parte del ADMIN
  const handleRelease = async (id) => {
    if (!window.confirm('¿Liberar este equipo?')) return;
    setError('');
    try {
      await apiFetch(`/api/labs/assignments/${id}/release`, 'PATCH', {
        reporteFalla: false,
        descripcionFalla: '',
      });
      cargarAsignaciones();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
   <section className="admin-seccion">
        <h2>Asignaciones</h2>
        <p className="admin-subtitulo">Equipos en uso ahora y el historial de todas las asignaciones.</p>
        <div className="admin-barra">
          <div className="vista-botones" role="group" aria-label="Tipo de asignaciones">
            <button
              className={`vista-boton ${vista === 'ACTIVAS' ? 'vista-boton-activo' : ''}`}
              onClick={() => handleVista('ACTIVAS')}
            >
              Activas ({totalActivas})
            </button>
            <button
              className={`vista-boton ${vista === 'HISTORIAL' ? 'vista-boton-activo' : ''}`}
              onClick={() => handleVista('HISTORIAL')}
            >
              Historial ({asignaciones.length})
            </button>
          </div>

          <button className="admin-actualizar" onClick={cargarAsignaciones}>↻ Actualizar</button>
        </div>

      {cargando && <p>Cargando asignaciones...</p>}
      {error && <p className="mensaje-error">{error}</p>}
      {!cargando && !error && asignacionesMostradas.length === 0 && <p>No hay asignaciones para mostrar.</p>}

      <div className="tabla-contenedor">
        <table className="tabla">
          <thead>
            <tr>
              <th>PC</th>
              <th>Laboratorio</th>
              <th>Usuario</th>
              <th>Matrícula</th>
              <th>Materia</th>
              <th>Horas</th>
              <th>Inicio</th>
              <th>Fin</th>
              <th>Duración</th>
              <th>Estatus</th>
              <th>Falla</th>
              <th>Liberación</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {asignacionesMostradas.map((a) => {
              // Solo las activas tienen tiempo corriendo
              const tiempo = calcularTiempo(a.inicio,a.fin, a.finEstimado);
              return (
              <tr key={a.assignmentId} className={a.estatus === 'ASIGNADA' && tiempo.excedido ? 'fila-excedida' : ''}>
                <td>{a.pc}</td>
                <td>{a.laboratorio}</td>
                <td>{a.usuario}</td>
                <td>{a.matricula}</td>
                <td>{a.materia || '—'}</td>
                <td>{a.horasUso || '—'}</td>
                <td>{formatearFecha(a.inicio)}</td>
                <td>{formatearFecha(a.fin)}</td>
                <td>
                  {tiempo.texto}
                  {tiempo.excedido && ' (excedido)'}
                </td>
                <td>{a.estatus}</td>
                <td>{a.reporteFalla ? a.descripcionFalla || 'Sí' : '—'}</td>
                <td>{a.liberacionForzada ? 'Forzada por admin' : a.estatus === 'LIBERADA' ? 'Por el usuario' : '—'}</td>
                <td>
                  {a.estatus === 'ASIGNADA' && (
                    <button className="admin-btn-secundario" onClick={() => handleRelease(a.assignmentId)}>
                      Liberar
                    </button>
                  )}
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default MonitorAsignaciones;
