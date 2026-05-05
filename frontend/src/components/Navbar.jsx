import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/offres', label: 'Offres' },
  { to: '/candidatures', label: 'Mes candidatures' },
  { to: '/profil', label: 'Mon profil' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
      }}>
        {/* Logo */}
        <Link to="/offres" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32,
            background: 'var(--gold)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne', fontWeight: 800, fontSize: 14, color: '#0a0a0f',
          }}>T</div>
          <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 18 }}>
            Tanit<span style={{ color: 'var(--gold)' }}>·AI</span>
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', gap: 4 }}>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} style={{
              padding: '8px 16px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              color: location.pathname === l.to ? 'var(--gold)' : 'var(--text-muted)',
              background: location.pathname === l.to ? 'rgba(201,168,76,0.1)' : 'transparent',
              transition: 'all 0.2s',
            }}>{l.label}</Link>
          ))}
        </div>

        {/* User */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            {user?.prenom} {user?.nom}
          </span>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: 13 }}>
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
}
