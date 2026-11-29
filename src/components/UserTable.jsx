import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import apiFetch from '../services/apiFetch';
import '../css/tabla.css';
import '../css/usuarios.css';

const TablaUsuarios = () => {
  const { usuario } = useContext(AuthContext);
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Carga inicial de la lista de usuarios
  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const datos = await apiFetch('/api/users');
        setUsuarios(datos);
      } catch (err) {
        setError(err.message);
      }
      setCargando(false);
    };
    cargarUsuarios();
  }, []);

  // Buscador por nombre o matrícula
  const texto = busqueda.trim();
  const usuariosFiltrados = usuarios.filter(
    (u) => u.nombre.includes(texto) || u.matricula.includes(texto)
  );

  const handleRol = async (id, nuevoRol) => {
    setError('');
    try {
      await apiFetch(`/api/users/${id}/role`, 'PATCH', { rol: nuevoRol });
      setUsuarios(usuarios.map((u) => (u.id === id ? { ...u, rol: nuevoRol } : u)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="usuarios-seccion">

      <input
        className="usuarios-buscador"
        type="search"
        placeholder="Buscar por nombre o matrícula"
        aria-label="Buscar usuario"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando && <p>Cargando usuarios...</p>}
      {error && <p className="mensaje-error">{error}</p>}
      {!cargando && !error && usuariosFiltrados.length === 0 && <p>No se encontraron usuarios.</p>}

      <div className="tabla-contenedor">
        <table className="tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Matrícula</th>
              <th>Correo</th>
              <th>Estatus</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.map((u) => (
              <tr key={u.id}>
                <td>{u.nombre}</td>
                <td>{u.matricula}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`badge ${u.activo ? 'badge-activo' : 'badge-inactivo'}`}>
                    {u.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  {/* El ADMIN no puede cambiar su propio rol para no quedarse sin acceso */}
                  <select
                    aria-label={`Rol de ${u.nombre}`}
                    value={u.rol}
                    disabled={u.id === usuario.id}
                    onChange={(e) => handleRol(u.id, e.target.value)}
                  >
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default TablaUsuarios;
