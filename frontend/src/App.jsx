import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OffresPage from './pages/OffresPage';
import ProfilPage from './pages/ProfilPage';
import CandidaturesPage from './pages/CandidaturesPage';

export default function App() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/offres" /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/offres" /> : <RegisterPage />} />
        <Route path="/offres" element={<PrivateRoute><OffresPage /></PrivateRoute>} />
        <Route path="/profil" element={<PrivateRoute><ProfilPage /></PrivateRoute>} />
        <Route path="/candidatures" element={<PrivateRoute><CandidaturesPage /></PrivateRoute>} />
        <Route path="*" element={<Navigate to={user ? '/offres' : '/login'} />} />
      </Routes>
    </>
  );
}
