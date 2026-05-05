import { useState, useEffect } from 'react';
import { offresService, candidaturesService } from '../services/api';

const MOCK_OFFRES = [
  { _id: '1', titre: 'Développeur React Senior', entreprise: 'TechTunisie', region: 'Tunis', type: 'CDI', description: 'Rejoignez notre équipe frontend en pleine croissance. React, TypeScript, et bonnes pratiques sont au cœur du poste.', competencesRequises: ['React', 'TypeScript', 'Node.js'], salaire: '2500–3500 TND', createdAt: new Date().toISOString() },
  { _id: '2', titre: 'Data Scientist – NLP', entreprise: 'AI Maghreb', region: 'Sfax', type: 'CDI', description: 'Travaillez sur des modèles NLP pour l\'analyse de texte en arabe tunisien.', competencesRequises: ['Python', 'TF-IDF', 'spaCy'], salaire: '3000–4000 TND', createdAt: new Date().toISOString() },
  { _id: '3', titre: 'Stage DevOps', entreprise: 'CloudTN', region: 'Sousse', type: 'Stage', description: 'Découvrez le monde du DevOps avec Docker, Kubernetes et GitHub Actions.', competencesRequises: ['Docker', 'Linux', 'Git'], salaire: '600 TND', createdAt: new Date().toISOString() },
  { _id: '4', titre: 'Backend Node.js', entreprise: 'FinTech Carthage', region: 'Tunis', type: 'CDI', description: 'API REST, PostgreSQL, architecture microservices pour une fintech en expansion.', competencesRequises: ['Node.js', 'Express', 'PostgreSQL'], salaire: '2200–3000 TND', createdAt: new Date().toISOString() },
];

export default function OffresPage() {
  const [offres, setOffres] = useState(MOCK_OFFRES);
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selected, setSelected] = useState(null);
  const [postulating, setPostulating] = useState(false);
  const [success, setSuccess] = useState('');

  const filtered = offres.filter((o) => {
    const matchSearch = !search || o.titre.toLowerCase().includes(search.toLowerCase()) || o.entreprise.toLowerCase().includes(search.toLowerCase());
    const matchRegion = !regionFilter || o.region === regionFilter;
    const matchType = !typeFilter || o.type === typeFilter;
    return matchSearch && matchRegion && matchType;
  });

  const handlePostuler = async (offre) => {
    setPostulating(true);
    try {
      await candidaturesService.postuler(offre._id, '');
      setSuccess(`Candidature envoyée pour "${offre.titre}" !`);
      setSelected(null);
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur lors de la candidature');
    } finally {
      setPostulating(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 8 }}>
          Offres d'emploi
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>{filtered.length} offre(s) disponible(s)</p>
      </div>

      {success && (
        <div style={{
          background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)',
          color: 'var(--success)', padding: '12px 16px', borderRadius: 8, marginBottom: 20, fontSize: 14,
        }}>{success}</div>
      )}

      {/* Filtres */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
        <input
          className="input"
          placeholder="Rechercher un poste ou une entreprise..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200 }}
        />
        <select className="input" value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} style={{ width: 160 }}>
          <option value="">Toutes les régions</option>
          {['Tunis', 'Sfax', 'Sousse', 'Monastir', 'Bizerte'].map((r) => <option key={r}>{r}</option>)}
        </select>
        <select className="input" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ width: 140 }}>
          <option value="">Tous les types</option>
          {['CDI', 'CDD', 'Stage', 'Freelance'].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      {/* Liste offres */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
        {filtered.map((offre) => (
          <div key={offre._id} className="card fade-up" style={{
            cursor: 'pointer',
            border: selected?._id === offre._id ? '1px solid var(--gold)' : '1px solid var(--border)',
            transition: 'all 0.2s',
          }}
            onClick={() => setSelected(selected?._id === offre._id ? null : offre)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 17, marginBottom: 4 }}>{offre.titre}</h3>
                <p style={{ color: 'var(--gold)', fontSize: 14, fontWeight: 500 }}>{offre.entreprise}</p>
              </div>
              <span style={{
                background: 'rgba(201,168,76,0.15)', color: 'var(--gold)',
                padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
              }}>{offre.type}</span>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>
              📍 {offre.region} · {offre.salaire}
            </p>

            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 16 }}>
              {offre.description.slice(0, 100)}...
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
              {offre.competencesRequises.map((c) => (
                <span key={c} style={{
                  background: 'var(--surface2)', border: '1px solid var(--border)',
                  padding: '3px 10px', borderRadius: 20, fontSize: 12, color: 'var(--text-muted)',
                }}>{c}</span>
              ))}
            </div>

            {selected?._id === offre._id && (
              <button
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={(e) => { e.stopPropagation(); handlePostuler(offre); }}
                disabled={postulating}
              >
                {postulating ? <span className="spinner" /> : '✦ Postuler maintenant'}
              </button>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <p>Aucune offre ne correspond à vos critères</p>
        </div>
      )}
    </div>
  );
}
