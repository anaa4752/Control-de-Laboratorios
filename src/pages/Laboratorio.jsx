import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PcCard from '../components/PcCard';
import FormularioAsignacion from '../components/FormAssignment';
import FormularioComputadora from '../components/FormComputer';
import apiFetch from '../services/apiFetch';
import '../css/laboratorios.css';
import "../css/asignacion.css";

const Laboratorio = () => {
  const { nombre } = useParams();
  const [computadoras, setComputadoras] = useState([]);
  const [estatus, setEstatus] = useState('TODOS');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [pcSeleccionada, setPcSeleccionada] = useState(null);
  const [pcEditando, setPcEditando] = useState(null);

  const cargarComputadoras = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/computers');
      // nos quedamos solo con las PC del laboratorio de la URL
      setComputadoras(datos.filter((pc) => pc.laboratorio === nombre));
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // Se ejecuta al abrir la pantalla y cada vez que cambia el laboratorio de la URL
  useEffect(() => {
    cargarComputadoras();
  }, [nombre]);

  // Si hay un estatus elegido, se muestran solo las PC con ese estatus
  let pcsFiltradas = computadoras;
  if (estatus !== 'TODOS') {
    pcsFiltradas = computadoras.filter((pc) => pc.estatus === estatus);
  }

  const handleSelectEstatus = (e) => {
    setEstatus(e.target.value);
  };

  const handleAsignar = (pc) => {
    setPcSeleccionada(pc);
  };

  const handleEditar = (pc) => {
    setPcEditando(pc);
  };

  return (
    <>
      <Navbar titulo={`LABORATORIO ${nombre}`} />
      <main className="contenedor">
        <div className="lab-controles">
          <Link className="lab-volver" to="/dashboard">← Edificios</Link>

          <select
            className="lab-estatus"
            aria-label="Filtrar por estatus"
            value={estatus}
            onChange={(e) => handleSelectEstatus(e)}
          >
            <option value="TODOS">Todos los estatus</option>
            <option value="DISPONIBLE">Disponibles</option>
            <option value="OCUPADA">Ocupadas</option>
            <option value="MANTENIMIENTO">En mantenimiento</option>
          </select>
        </div>

        <p className="lab-leyenda">
          <span className="estatus-disponible">● DISPONIBLE</span>
          <span className="estatus-ocupada">■ OCUPADA</span>
          <span className="estatus-mantenimiento">▲ MANTENIMIENTO</span>
        </p>

        {cargando && <p>Cargando equipos...</p>}
        {error && (
          <p className="mensaje-error">
            {error} <button className="lab-reintentar" onClick={cargarComputadoras}>Reintentar</button>
          </p>
        )}
        {!cargando && !error && pcsFiltradas.length === 0 && <p>No hay computadoras con ese filtro.</p>}

        <section className="lab-grid">
          {pcsFiltradas.map((pc) => (
            <PcCard 
            key={pc.id} 
            pc={pc} 
            handleAsignar={handleAsignar}
            handleEditar={handleEditar}
            />
          ))}
        </section>
      </main>

      {pcSeleccionada && (
        <FormularioAsignacion
          pc={pcSeleccionada}
          setPcSeleccionada={setPcSeleccionada}
          recargar={cargarComputadoras}
        />
      )}

      {pcEditando && (
        <FormularioComputadora
          pc={pcEditando}
          setPcEditando={setPcEditando}
          recargar={cargarComputadoras}
        />
      )}
    </>
  );
};

export default Laboratorio;