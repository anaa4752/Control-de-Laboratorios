import { useContext } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

//Nos ayuda a mantener las rutas correspondientes a cada rol
//si es que un usuario quiere entrar a una ruta restringida sera redirigido al login
const ProtectedRoute = ({ children, soloAdmin = false,soloUser = false }) => {
//children es el contenido que se renderiza dentro de este componente
    const { token, usuario } = useContext(AuthContext);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (soloAdmin && usuario.rol !== 'ADMIN') {
    return (
      <main className="contenedor">
        <h1>Acceso restringido</h1>
        <p>No tienes permiso para ver esta pantalla.</p>
        <Link to="/dashboard">Volver a laboratorios</Link>
      </main>
    );
  }

  if (soloUser && usuario.rol !== 'USER') {
    return (
      <main className="contenedor">
        <h1>Acceso restringido</h1>
        <p>Esta pantalla es solo para usuarios que se asignan computadoras.</p>
        <Link to="/dashboard">Volver a laboratorios</Link>
      </main>
    );
  }

  return children;
};

export default ProtectedRoute;