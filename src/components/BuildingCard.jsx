import '../css/dashboard.css';

// Botón de un edificio igual que un componente con props, avisa al padre con handleSelect 
const EdificioCard = ({ edificio, seleccionado, handleSelect }) => {
  return (
    <button
      className={seleccionado ? 'edificio edificio-activo' : 'edificio'}
      onClick={() => handleSelect(edificio)}
    >
      <svg className="edificio-icono" viewBox="0 0 60 60" aria-hidden="true">
        <rect x="14" y="8" width="32" height="44" rx="3" fill="currentColor" />
        <rect x="20" y="16" width="6" height="6" fill="#F2F2F2" />
        <rect x="34" y="16" width="6" height="6" fill="#F2F2F2" />
        <rect x="20" y="28" width="6" height="6" fill="#F2F2F2" />
        <rect x="34" y="28" width="6" height="6" fill="#F2F2F2" />
        <rect x="26" y="40" width="8" height="12" fill="#F2F2F2" />
      </svg>
      <span className="edificio-nombre">{edificio.nombre}</span>
    </button>
  );
};

export default EdificioCard;
