import { useState, useEffect } from 'react';
import { profileService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProfilPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({ nom: '', prenom: '', telephone: '', adresse: '', competences: '', experience: '', formation: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [cvFile, setCvFile] = useState(null);
  const [cvUploading, setCvUploading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        nom: user.nom || '',
        prenom: user.prenom || '',
        telephone: user.telephone || '',
        adresse: user.adresse || '',
        competences: (user.competences || []).join(', '),
        experience: user.experience || '',
        formation: user.formation || '',
      });
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await profileService.updateMe({
        ...form,
        competences: form.competences.split(',').map((c) => c.trim()).filter(Boolean),
      });
      setSuccess('Profil mis à jour avec succès !');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  const handleCvUpload = async () => {
    if (!cvFile) return;
    setCvUploading(true);
    try {
      await profileService.uploadCV(cvFile);
      setSuccess('CV uploadé avec succès !');
      setCvFile(null);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors de l\'upload du CV');
    } finally {
      setCvUploading(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="page-wrapper" style={{ maxWidth: 720 }}>
      <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Mon profil</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Complétez votre profil pour maximiser votre score IA</p>

      {success && <div style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', color: 'var(--success)', padding: '12px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14 }}>{success}</div>}
      {error && <div className="error-msg">{error}</div>}

      {/* CV Upload */}
      <div className="card" style={{ marginBottom: 24, borderColor: 'rgba(201,168,76,0.3)' }}>
        <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 16 }}>📄 Mon CV</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <label style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 18px', border: '1px dashed var(--border)',
            borderRadius: 8, cursor: 'pointer', fontSize: 14, color: 'var(--text-muted)',
            transition: 'border-color 0.2s',
          }}>
            <input type="file" accept=".pdf,.docx" style={{ display: 'none' }}
              onChange={(e) => setCvFile(e.target.files[0])} />
            📎 {cvFile ? cvFile.name : 'Choisir un fichier PDF ou DOCX'}
          </label>
          {cvFile && (
            <button className="btn btn-primary" onClick={handleCvUpload} disabled={cvUploading}>
              {cvUploading ? <span className="spinner" /> : 'Uploader'}
            </button>
          )}
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>Formats acceptés : PDF, DOCX — Max 5 Mo</p>
      </div>

      {/* Infos */}
      <div className="card">
        <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 24 }}>✦ Informations personnelles</h3>
        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="label">Prénom</label>
              <input className="input" value={form.prenom} onChange={set('prenom')} required />
            </div>
            <div className="form-group">
              <label className="label">Nom</label>
              <input className="input" value={form.nom} onChange={set('nom')} required />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="label">Téléphone</label>
              <input className="input" placeholder="+216 XX XXX XXX" value={form.telephone} onChange={set('telephone')} />
            </div>
            <div className="form-group">
              <label className="label">Adresse</label>
              <input className="input" placeholder="Tunis, Tunisie" value={form.adresse} onChange={set('adresse')} />
            </div>
          </div>
          <div className="form-group">
            <label className="label">Compétences (séparées par des virgules)</label>
            <input className="input" placeholder="React, Node.js, MongoDB..." value={form.competences} onChange={set('competences')} />
          </div>
          <div className="form-group">
            <label className="label">Expérience</label>
            <textarea className="input" placeholder="Décrivez votre expérience professionnelle..." value={form.experience} onChange={set('experience')} rows={3} style={{ resize: 'vertical' }} />
          </div>
          <div className="form-group">
            <label className="label">Formation</label>
            <textarea className="input" placeholder="Votre parcours académique..." value={form.formation} onChange={set('formation')} rows={3} style={{ resize: 'vertical' }} />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading} style={{ minWidth: 160 }}>
            {loading ? <span className="spinner" /> : 'Sauvegarder'}
          </button>
        </form>
      </div>
    </div>
  );
}
