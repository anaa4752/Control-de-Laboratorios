import '../css/laboratorios.css';

const ICONOS = { DISPONIBLE: '●', OCUPADA: '■', MANTENIMIENTO: '▲' };

// Igual que el componente Paciente recibe los datos por props
const PcCard = ({ pc }) => {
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
      <button
        className="btn-asignar"
        disabled={pc.estatus !== 'DISPONIBLE'}
        onClick={() => handleAsignar(pc)}
      >
        Asignar
      </button>
    </article>
  );
};

export default PcCard;
