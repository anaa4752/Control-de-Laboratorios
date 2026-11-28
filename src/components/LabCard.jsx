import '../css/dashboard.css';

const LabCard = ({ nombre, total, disponibles, ocupadas, mantenimiento, handleVer }) => {
  return (
    <article className="lab-tarjeta">
      <h2 className="lab-tarjeta-nombre">{nombre}</h2>
      <p className="lab-tarjeta-total">{total} computadoras</p>

      <p className="lab-tarjeta-estatus">
        <span className="lab-ok">● Disponibles: {disponibles}</span>
        <span className="lab-bad">■ Ocupadas: {ocupadas}</span>
        <span className="lab-warn">▲ En mantenimiento: {mantenimiento}</span>
      </p>

      <button className="lab-tarjeta-btn" onClick={() => handleVer(nombre)}>Ver computadoras</button>
    </article>
  );
};

export default LabCard;