import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', password: '', role: 'candidat' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/offres');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      padding: 24,
    }}>
      <div style={{
        position: 'fixed', bottom: '-20%', left: '-10%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="card fade-up" style={{ width: '100%', maxWidth: 480 }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'Syne', fontSize: 26, fontWeight: 800, marginBottom: 6 }}>
            Créer un compte
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Rejoignez Tanit-Talent AI et trouvez votre prochaine opportunité
          </p>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="label">Prénom</label>
              <input className="input" placeholder="Rania" value={form.prenom} onChange={set('prenom')} required />
            </div>
            <div className="form-group">
              <label className="label">Nom</label>
              <input className="input" placeholder="Ben Ali" value={form.nom} onChange={set('nom')} required />
            </div>
          </div>
          <div className="form-group">
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="votre@email.tn" value={form.email} onChange={set('email')} required />
          </div>
          <div className="form-group">
            <label className="label">Mot de passe</label>
            <input className="input" type="password" placeholder="Min. 6 caractères" value={form.password} onChange={set('password')} required minLength={6} />
          </div>
          <div className="form-group">
            <label className="label">Vous êtes</label>
            <select className="input" value={form.role} onChange={set('role')}>
              <option value="candidat">Candidat — Je cherche un emploi</option>
              <option value="recruteur">Recruteur — Je recrute des talents</option>
            </select>
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{ width: '100%', height: 48, fontSize: 15 }}>
            {loading ? <span className="spinner" /> : 'Créer mon compte'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          Déjà un compte ?{' '}
          <Link to="/login" style={{ color: 'var(--gold)', fontWeight: 500 }}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
