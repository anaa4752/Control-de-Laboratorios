import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import Dashboard from './pages/Dashboard';
import Laboratorio from './pages/Laboratorio';
import ProtectedRoute from './components/ProtectedRoute';
import MiSesion from './pages/MySession';

function App() {
  return (
      <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/laboratorio/:nombre" element={<ProtectedRoute><Laboratorio /></ProtectedRoute>} />
<<<<<<< Updated upstream
      <Route path="/mi-sesion" element={<ProtectedRoute><MiSesion /></ProtectedRoute>} />
=======
      <Route path="/mi-sesion" element={<ProtectedRoute soloUser><MiSesion /></ProtectedRoute>} />
      <Route path="/usuarios" element={<ProtectedRoute soloAdmin><Usuarios /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute soloAdmin><Admin /></ProtectedRoute>} />
>>>>>>> Stashed changes
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;