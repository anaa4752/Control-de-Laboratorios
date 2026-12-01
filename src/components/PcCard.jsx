import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../css/laboratorios.css';

const ICONOS = { DISPONIBLE: '●', OCUPADA: '■', MANTENIMIENTO: '▲' };

// Igual que el componente Paciente recibe los datos por props
const PcCard = ({ pc,handleAsignar, handleEditar }) => {
  const { usuario } = useContext(AuthContext);
  // Clase de color según el estatus de las pcs
  let color = 'pc-disponible';
  if (pc.estatus === 'OCUPADA') {
    color = 'pc-ocupada';
  } else if (pc.estatus === 'MANTENIMIENTO') {
    color = 'pc-mantenimiento';
  }

  return (
    <article className={`pc ${color}`}>
      <h3 className="pc-inventario">{pc.numeroInventario}</h3>
      <p className="pc-specs">{pc.especificaciones}</p>
      <span className={`pc-estatus ${color}`}>{ICONOS[pc.estatus]} {pc.estatus}</span>
      {usuario.rol === 'USER' && (//los usuuarios solo pueden asignar pcs
        <button
          className="btn-asignar"
          disabled={pc.estatus !== 'DISPONIBLE'}
          onClick={() => handleAsignar(pc)}
        >
          Asignar
        </button>
    )}
    {usuario.rol === 'ADMIN' && (// el admin edita o elimina las pcs en lugar de asignarlas
        <div className="pc-acciones">
          <button 
          className="btn-asignar" 
          onClick={() => handleEditar(pc)}>
            Editar
          </button>
        </div>
      )}
    </article>
  );
};

export default PcCard;