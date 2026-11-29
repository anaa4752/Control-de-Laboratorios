import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../css/navbar.css';

const Navbar = ({ titulo }) => {
  const { usuario, cerrarSesion } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSalir = () => {
    cerrarSesion();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <h1 className="navbar-titulo">{titulo}</h1>

      <nav className="navbar-enlaces">
        <NavLink to="/dashboard">Laboratorios</NavLink>
        {usuario.rol === 'USER' && <NavLink to="/mi-sesion">Mi sesión</NavLink>}
        {/* Estos enlaces solo los ve el ADMIN */}
        {usuario.rol === 'ADMIN' && <NavLink to="/usuarios">Usuarios</NavLink>}
        {usuario.rol === 'ADMIN' && <NavLink to="/admin">Panel TI</NavLink>}
      </nav>

      <div className="navbar-usuario">
        <span>{usuario.nombre} · {usuario.rol}</span>
        <button className="navbar-btn-salir" onClick={handleSalir}>Salir</button>
      </div>
    </header>
  );
};

export default Navbar;