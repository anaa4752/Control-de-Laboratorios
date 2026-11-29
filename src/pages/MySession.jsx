import { useState, useEffect, useContext } from 'react';
import Navbar from '../components/Navbar';
import TarjetaSesion from '../components/SessionCard';
import { AuthContext } from '../context/AuthContext';
import apiFetch from '../services/apiFetch';
import '../css/sesion.css';

const MiSesion = () => {
  const { usuario } = useContext(AuthContext);
  const [asignaciones, setAsignaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarAsignaciones = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/assignments');
      // Solo los equipos ASIGNADOS del usuario. El USER recibe los suyos; el ADMIN recibe todos y se filtra por nombre
      const propias = datos.filter(
        (a) => a.estatus === 'ASIGNADA' && (usuario.rol === 'USER' || a.usuario === usuario.nombre)
      );
      setAsignaciones(propias);
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // Carga inicial al abrir la pantalla
  useEffect(() => {
    cargarAsignaciones();
  }, []);

  return (
    <>
      <Navbar titulo="MI SESIÓN ACTIVA" />
      <main className="contenedor">
        {cargando && <p>Cargando tu sesión...</p>}
        {error && <p className="mensaje-error">{error}</p>}

        {!cargando && !error && asignaciones.length === 0 && (
          <div className="sesion-vacia">
            <h2>No tienes ningún equipo asignado</h2>
            <p>Ve a Laboratorios y elige una computadora disponible.</p>
          </div>
        )}

        <section className="sesion-lista">
          {asignaciones.map((asignacion) => (
            <TarjetaSesion
              key={asignacion.assignmentId}
              asignacion={asignacion}
              recargar={cargarAsignaciones}
            />
          ))}
        </section>
      </main>
    </>
  );
};

export default MiSesion;