import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'
import api from '../api'

export default function HomePage() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [topFilieres, setTopFilieres] = useState([])

  useEffect(() => {
    api.get('/recommendations/dashboard').then(res => {
      setStats(res.data)
      setTopFilieres(res.data.top_filieres?.slice(0, 4) || [])
    }).catch(() => {})
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Trouvez la filiere<br />qui vous correspond
          </h1>
          <p className="hero-subtitle">
            Systeme de Recommandation Scolaire Intelligent pour les etudiants de Lubumbashi.
            Basee sur l'intelligence artificielle et les retours de la communaute universitaire.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/recommandations" className="btn btn-primary btn-lg">
                Obtenir mes recommandations
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">Commencer</Link>
                <Link to="/filieres" className="btn btn-outline btn-lg">Explorer les filieres</Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-icon">🤖</div>
            <h3>IA Hybride</h3>
            <p>Filtrage collaboratif + Contenu + Analyse de sentiments</p>
          </div>
          <div className="hero-card">
            <div className="hero-card-icon">📊</div>
            <h3>Big Data</h3>
            <p>Architecture Lambda pour le traitement des donnees</p>
          </div>
          <div className="hero-card">
            <div className="hero-card-icon">💬</div>
            <h3>NLP</h3>
            <p>Analyse des retours textuels en francais</p>
          </div>
        </div>
      </section>

      {stats && (
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total_users}</div>
              <div className="stat-label">Utilisateurs</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.total_filieres}</div>
              <div className="stat-label">Filieres</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.total_retours}</div>
              <div className="stat-label">Retours</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.avg_satisfaction ? stats.avg_satisfaction.toFixed(1) : '-'}/5</div>
              <div className="stat-label">Satisfaction moyenne</div>
            </div>
          </div>
        </section>
      )}

      {topFilieres.length > 0 && (
        <section className="section">
          <h2 className="section-title">Filieres les mieux notees</h2>
          <div className="filieres-grid">
            {topFilieres.map(f => (
              <Link to={`/filieres/${f.id}`} key={f.id} className="filiere-card">
                <div className="filiere-card-score">{'★'} {f.score.toFixed(1)}/5</div>
                <h3 className="filiere-card-name">{f.nom}</h3>
                <p className="filiere-card-inst">{f.institution}</p>
                <span className="filiere-card-retours">{f.nb_retours} retours</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section how-it-works">
        <h2 className="section-title">Comment ca marche ?</h2>
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Creez votre profil</h3>
            <p>Renseignez vos resultats academiques, interets et objectifs professionnels</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Obtenez vos recommandations</h3>
            <p>Notre algorithme hybride analyse votre profil et les retours de la communaute</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Explorez et comparez</h3>
            <p>Consultez les fiches detaillees, les retours et comparez les filieres</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Partagez votre experience</h3>
            <p>Aidez les futurs etudiants en soumettant vos retours d'experience</p>
          </div>
        </div>
      </section>
    </div>
  )
}
