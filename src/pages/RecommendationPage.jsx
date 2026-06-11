import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScoreBar from '../components/ScoreBar'
import api from '../api'

export default function RecommendationPage() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadRecommendations()
  }, [])

  const loadRecommendations = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/recommendations')
      setRecommendations(res.data)
    } catch (err) {
      setError("Completez votre profil (resultats + interets) pour obtenir des recommandations personnalisees.")
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="page">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Calcul de vos recommandations en cours...</p>
          <p className="loading-sub">Analyse du profil | Filtrage collaboratif | Analyse de sentiments</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">Vos Recommandations</h1>
      <p className="page-subtitle">
        Basees sur votre profil, les retours de la communaute et l'analyse de sentiments
      </p>

      {error && <div className="alert alert-warning">{error} <Link to="/profil">Completer mon profil</Link></div>}

      <div className="reco-list">
        {recommendations.map((rec) => (
          <div key={rec.filiere_id} className={`reco-card reco-rank-${rec.rang}`}>
            <div className="reco-header">
              <div className="reco-rank">#{rec.rang}</div>
              <div className="reco-info">
                <h2 className="reco-name">{rec.filiere_nom}</h2>
                <p className="reco-inst">{rec.institution_nom} — {rec.domaine_nom}</p>
              </div>
              <div className="reco-score-badge">
                <span className="reco-score-number">{Math.round(rec.score_global * 100)}%</span>
                <span className="reco-score-label">Score global</span>
              </div>
            </div>

            <div className="reco-scores">
              <ScoreBar label="Compatibilite profil" value={rec.score_cb} color="#2b6cb0" />
              <ScoreBar label="Etudiants similaires" value={rec.score_cf} color="#38a169" />
              <ScoreBar label="Sentiment retours" value={rec.score_sentiment} color="#d69e2e" />
            </div>

            <div className="reco-explanation">
              <span className="reco-explanation-icon">💡</span>
              <p>{rec.explication}</p>
            </div>

            <div className="reco-meta">
              {rec.taux_reussite && (
                <span className="reco-tag">Reussite: {rec.taux_reussite}%</span>
              )}
              <span className="reco-tag">{rec.nb_retours} retours</span>
            </div>

            <div className="reco-actions">
              <Link to={`/filieres/${rec.filiere_id}`} className="btn btn-primary btn-sm">Voir la fiche</Link>
            </div>
          </div>
        ))}
      </div>

      {recommendations.length > 0 && (
        <div className="reco-legend">
          <h3>Comment lire ces scores ?</h3>
          <ul>
            <li><strong>Compatibilite profil (CB) :</strong> Correspondance entre vos resultats/interets et les exigences de la filiere</li>
            <li><strong>Etudiants similaires (CF) :</strong> Satisfaction des etudiants au profil proche du votre</li>
            <li><strong>Sentiment retours (SA) :</strong> Analyse NLP des commentaires textuels sur la filiere</li>
          </ul>
        </div>
      )}
    </div>
  )
}
