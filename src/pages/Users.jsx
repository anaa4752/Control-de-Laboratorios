import Navbar from '../components/Navbar';
import TablaUsuarios from '../components/UserTable';

// Pantalla 3 (solo ADMIN): la ruta se protege con soloAdmin en App.jsx
const Usuarios = () => {
  return (
    <>
      <Navbar titulo="GESTIÓN DE USUARIOS" />
      <main className="contenedor">
        <TablaUsuarios />
      </main>
    </>
  );
};

export default Usuarios;
