import { useState } from 'react';
import Navbar from '../components/Navbar';
import FormularioComputadora from '../components/FormComputer';
import FormularioEquipo from '../components/FormEquipment';
import MonitorAsignaciones from '../components/AssignmentMonitor';
import TablaUsuarios from '../components/UserTable';
import '../css/admin.css';

const SECCIONES = [
  { id: 'computadora', nombre: 'Computadora' },
  { id: 'equipo', nombre: 'Equipo' },
  { id: 'monitor', nombre: 'Asignaciones y usuarios' },
];

const Admin = () => {
  const [seccion, setSeccion] = useState('computadora');

  const handleSeccion = (id) => {
    setSeccion(id);
  };

  return (
    <>
      <Navbar titulo="PANEL DE SOPORTE TI" />
      <main className="contenedor">
        <div className="admin-tabs">
          {SECCIONES.map((s) => (
            <button
              key={s.id}
              className={`admin-tab ${seccion === s.id ? 'admin-tab-activa' : ''}`}
              onClick={() => handleSeccion(s.id)}
            >
              {s.nombre}
            </button>
          ))}
        </div>

        {seccion === 'computadora' && <FormularioComputadora />}
        {seccion === 'equipo' && <FormularioEquipo />}
        {seccion === 'monitor' && (
          <>
            <MonitorAsignaciones />
            <TablaUsuarios />
          </>
        )}
      </main>
    </>
  );
};

export default Admin;
