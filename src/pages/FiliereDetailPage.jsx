import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api'

export default function FiliereDetailPage() {
  const { id } = useParams()
  const [filiere, setFiliere] = useState(null)
  const [retours, setRetours] = useState([])

  useEffect(() => {
    api.get(`/filieres/${id}`).then(r => setFiliere(r.data))
    api.get(`/filieres/${id}/retours`).then(r => setRetours(r.data))
  }, [id])

  if (!filiere) return <div className="page"><div className="loading"><div className="loading-spinner"></div></div></div>

  const sentimentColor = (label) => {
    if (label === 'positif') return '#38a169'
    if (label === 'negatif') return '#e53e3e'
    return '#a0aec0'
  }

  return (
    <div className="page">
      <Link to="/filieres" className="back-link">← Retour aux filieres</Link>

      <div className="detail-header">
        <div>
          <span className="detail-domain">{filiere.domaine_nom}</span>
          <h1 className="detail-title">{filiere.nom}</h1>
          <p className="detail-inst">{filiere.institution_nom}</p>
        </div>
        <div className="detail-stats">
          {filiere.score_moyen && (
            <div className="detail-stat">
              <span className="detail-stat-value">{'★'} {filiere.score_moyen}</span>
              <span className="detail-stat-label">Score moyen</span>
            </div>
          )}
          <div className="detail-stat">
            <span className="detail-stat-value">{filiere.nb_retours}</span>
            <span className="detail-stat-label">Retours</span>
          </div>
          {filiere.taux_reussite && (
            <div className="detail-stat">
              <span className="detail-stat-value">{filiere.taux_reussite}%</span>
              <span className="detail-stat-label">Reussite</span>
            </div>
          )}
          <div className="detail-stat">
            <span className="detail-stat-value">{filiere.duree} ans</span>
            <span className="detail-stat-label">Duree</span>
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <div className="card">
          <h2 className="card-title">Description</h2>
          <p>{filiere.description}</p>
        </div>

        <div className="card">
          <h2 className="card-title">Prerequis</h2>
          <p>{filiere.prerequis || 'Non specifies'}</p>
        </div>

        <div className="card">
          <h2 className="card-title">Debouches professionnels</h2>
          <p>{filiere.debouches || 'Non specifies'}</p>
        </div>

        {filiere.programme && (
          <div className="card">
            <h2 className="card-title">Programme</h2>
            <p>{filiere.programme}</p>
          </div>
        )}
      </div>

      <div className="section">
        <h2 className="section-title">Retours d'experience ({retours.length})</h2>

        {retours.length === 0 ? (
          <div className="empty-state">
            <p>Aucun retour pour cette filiere.</p>
            <Link to="/retours" className="btn btn-primary btn-sm">Soumettre le premier retour</Link>
          </div>
        ) : (
          <div className="retours-list">
            {retours.map(r => (
              <div key={r.id} className="retour-card">
                <div className="retour-header">
                  <span className="retour-user">{r.user_nom}</span>
                  <span className="retour-type">{r.type_retour}</span>
                  {r.sentiment_label && (
                    <span className="sentiment-badge" style={{ backgroundColor: sentimentColor(r.sentiment_label) }}>
                      {r.sentiment_label === 'positif' ? '😊' : r.sentiment_label === 'negatif' ? '😞' : '😐'} {r.sentiment_label}
                    </span>
                  )}
                </div>
                <div className="retour-notes">
                  <span>Satisfaction: {'★'.repeat(r.note_satisfaction)}{'☆'.repeat(5 - r.note_satisfaction)}</span>
                  <span>Qualite: {'★'.repeat(r.note_qualite)}{'☆'.repeat(5 - r.note_qualite)}</span>
                  <span>Debouches: {'★'.repeat(r.note_debouches)}{'☆'.repeat(5 - r.note_debouches)}</span>
                </div>
                {r.commentaire && <p className="retour-comment">{r.commentaire}</p>}
                <span className="retour-date">{r.created_at ? new Date(r.created_at).toLocaleDateString('fr-FR') : ''}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
