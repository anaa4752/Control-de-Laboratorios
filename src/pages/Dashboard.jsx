import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LabCard from '../components/LabCard';
import EdificioCard from '../components/BuildingCard';
import apiFetch from '../services/apiFetch';
import  {Edificios} from '../utils/edificios';
import '../css/dashboard.css';

const Dashboard = () => {
  const [computadoras, setComputadoras] = useState([]);
  const [edificio, setEdificio] = useState(Edificios[0]); // por defecto aparece el edificio A
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const cargarComputadoras = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/computers');
      setComputadoras(datos);
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // Carga inicial al abrir la pantalla
  useEffect(() => {
    cargarComputadoras();
  }, []);

  // Total de PCs de un laboratorio
  const total = (lab) => computadoras.filter((pc) => pc.laboratorio === lab).length;

  // Cuenta las PC de un laboratorio según su estatus
  const contar = (lab, estatus) =>
    computadoras.filter((pc) => pc.laboratorio === lab && pc.estatus === estatus).length;

  const handleSelect = (edificioElegido) => {
    setEdificio(edificioElegido);
  };

  const handleVer = (laboratorio) => {
    navigate(`/laboratorio/${laboratorio}`);
  };

  return (
    <>
      <Navbar titulo="EDIFICIOS" />
      <main className="contenedor">
        <p>Selecciona un edificio</p>

        <section className="edificios">
          {Edificios.map((e) => (
            <EdificioCard
              key={e.nombre}
              edificio={e}
              seleccionado={e.nombre === edificio.nombre}
              handleSelect={handleSelect}
            />
          ))}
        </section>

        <h2 className="dashboard-subtitulo">Laboratorios de {edificio.nombre}</h2>

        {cargando && <p>Cargando laboratorios...</p>}
        {error && (
          <p className="mensaje-error">
            {error} <button className="lab-reintentar" onClick={cargarComputadoras}>Reintentar</button>
          </p>
        )}

        <section className="dashboard-grid">
          {edificio.laboratorios.map((lab) => (
            <LabCard
              key={lab}
              nombre={lab}
              total={total(lab)}
              disponibles={contar(lab, 'DISPONIBLE')}
              ocupadas={contar(lab, 'OCUPADA')}
              mantenimiento={contar(lab, 'MANTENIMIENTO')}
              handleVer={handleVer}
            />
          ))}
        </section>
      </main>
    </>
  );
};

export default Dashboard;
