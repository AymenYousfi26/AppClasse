import { useState, useEffect } from 'react';
import { candidaturesService } from '../services/api';

const MOCK_CANDIDATURES = [
  { _id: '1', offre: { titre: 'Développeur React Senior', entreprise: 'TechTunisie', region: 'Tunis', type: 'CDI' }, statut: 'En attente', scoreIA: 87, createdAt: new Date().toISOString() },
  { _id: '2', offre: { titre: 'Stage DevOps', entreprise: 'CloudTN', region: 'Sousse', type: 'Stage' }, statut: 'Accepté', scoreIA: 92, createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { _id: '3', offre: { titre: 'Data Scientist – NLP', entreprise: 'AI Maghreb', region: 'Sfax', type: 'CDI' }, statut: 'Refusé', scoreIA: 61, createdAt: new Date(Date.now() - 86400000 * 7).toISOString() },
];

const statutClass = { 'En attente': 'badge-attente', 'Accepté': 'badge-accepte', 'Refusé': 'badge-refuse' };
const statutEmoji = { 'En attente': '⏳', 'Accepté': '✅', 'Refusé': '❌' };

export default function CandidaturesPage() {
  const [candidatures, setCandidatures] = useState(MOCK_CANDIDATURES);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    candidaturesService.getMes()
      .then((data) => { if (data.length) setCandidatures(data); })
      .catch(() => {}) // Fallback sur mock
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: candidatures.length,
    accepte: candidatures.filter((c) => c.statut === 'Accepté').length,
    attente: candidatures.filter((c) => c.statut === 'En attente').length,
    avgScore: candidatures.length ? Math.round(candidatures.reduce((s, c) => s + (c.scoreIA || 0), 0) / candidatures.length) : 0,
  };

  return (
    <div className="page-wrapper">
      <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Mes candidatures</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Suivez l'état de vos candidatures en temps réel</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Total', value: stats.total, color: 'var(--text)' },
          { label: 'Acceptées', value: stats.accepte, color: 'var(--success)' },
          { label: 'En attente', value: stats.attente, color: 'var(--warning)' },
          { label: 'Score IA moyen', value: `${stats.avgScore}%`, color: 'var(--gold)' },
        ].map((s) => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, color: s.color, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Liste */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><span className="spinner" style={{ width: 32, height: 32 }} /></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {candidatures.map((c) => (
            <div key={c._id} className="card fade-up" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              {/* Score IA */}
              <div style={{ position: 'relative', width: 60, height: 60, flexShrink: 0 }}>
                <svg width="60" height="60" viewBox="0 0 60 60">
                  <circle cx="30" cy="30" r="24" fill="none" stroke="var(--border)" strokeWidth="4" />
                  <circle cx="30" cy="30" r="24" fill="none"
                    stroke={c.scoreIA >= 80 ? 'var(--success)' : c.scoreIA >= 60 ? 'var(--warning)' : 'var(--danger)'}
                    strokeWidth="4"
                    strokeDasharray={`${(c.scoreIA / 100) * 150.8} 150.8`}
                    strokeLinecap="round"
                    transform="rotate(-90 30 30)"
                  />
                </svg>
                <span style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Syne', fontWeight: 700, fontSize: 13,
                }}>{c.scoreIA}%</span>
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
                  {c.offre.titre}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--gold)', marginBottom: 4 }}>{c.offre.entreprise}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  📍 {c.offre.region} · {c.offre.type} · {new Date(c.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>

              {/* Statut */}
              <span className={`badge ${statutClass[c.statut]}`}>
                {statutEmoji[c.statut]} {c.statut}
              </span>
            </div>
          ))}
        </div>
      )}

      {candidatures.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
          <p>Vous n'avez pas encore postulé à une offre.</p>
        </div>
      )}
    </div>
  );
}
