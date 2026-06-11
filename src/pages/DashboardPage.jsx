import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../api'

const COLORS = ['#38a169', '#e53e3e', '#a0aec0', '#cbd5e0']

export default function DashboardPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    api.get('/recommendations/dashboard').then(r => setData(r.data))
  }, [])

  if (!data) return <div className="page"><div className="loading"><div className="loading-spinner"></div></div></div>

  const sentimentData = [
    { name: 'Positif', value: data.sentiment_distribution.positif },
    { name: 'Negatif', value: data.sentiment_distribution.negatif },
    { name: 'Neutre', value: data.sentiment_distribution.neutre },
    { name: 'Non analyse', value: data.sentiment_distribution.sans_analyse || 0 },
  ].filter(d => d.value > 0)

  const topFilieresData = data.top_filieres.map(f => ({
    name: f.nom.length > 15 ? f.nom.substring(0, 15) + '...' : f.nom,
    score: f.score,
    retours: f.nb_retours,
  }))

  return (
    <div className="page">
      <h1 className="page-title">Tableau de bord</h1>
      <p className="page-subtitle">Vue d'ensemble du systeme SRSI</p>

      <div className="dashboard-stats">
        <div className="dash-stat">
          <div className="dash-stat-icon">👥</div>
          <div className="dash-stat-number">{data.total_users}</div>
          <div className="dash-stat-label">Utilisateurs</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat-icon">🎓</div>
          <div className="dash-stat-number">{data.total_filieres}</div>
          <div className="dash-stat-label">Filieres</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat-icon">💬</div>
          <div className="dash-stat-number">{data.total_retours}</div>
          <div className="dash-stat-label">Retours</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat-icon">👨‍🏫</div>
          <div className="dash-stat-number">{data.total_enseignants}</div>
          <div className="dash-stat-label">Enseignants</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat-icon">⭐</div>
          <div className="dash-stat-number">{data.avg_satisfaction?.toFixed(1) || '-'}</div>
          <div className="dash-stat-label">Satisfaction /5</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2 className="card-title">Distribution des sentiments (NLP)</h2>
          <p className="card-desc">Analyse automatique des commentaires textuels</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={sentimentData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {sentimentData.map((entry, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Top filieres par score moyen</h2>
          <p className="card-desc">Basee sur les evaluations des etudiants et enseignants</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={topFilieresData} layout="vertical" margin={{ left: 10 }}>
                <XAxis type="number" domain={[0, 5]} />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => v.toFixed(2) + '/5'} />
                <Bar dataKey="score" fill="#2b6cb0" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Classement detaille des filieres</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Filiere</th>
              <th>Institution</th>
              <th>Score moyen</th>
              <th>Nb retours</th>
            </tr>
          </thead>
          <tbody>
            {data.top_filieres.map((f, i) => (
              <tr key={f.id}>
                <td>{i + 1}</td>
                <td><strong>{f.nom}</strong></td>
                <td>{f.institution}</td>
                <td>
                  <span className="table-score">{'★'} {f.score.toFixed(2)}/5</span>
                </td>
                <td>{f.nb_retours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2 className="card-title">Architecture technique du SRSI</h2>
        <div className="tech-stack">
          <div className="tech-item"><strong>Frontend:</strong> React.js + Vite + Recharts</div>
          <div className="tech-item"><strong>Backend:</strong> Python FastAPI + SQLAlchemy</div>
          <div className="tech-item"><strong>Base de donnees:</strong> SQLite (dev) / PostgreSQL + MongoDB (prod)</div>
          <div className="tech-item"><strong>Recommandation:</strong> Hybride (CF + CB + Analyse Sentiments)</div>
          <div className="tech-item"><strong>NLP:</strong> Analyse de sentiments lexicale francaise</div>
          <div className="tech-item"><strong>Big Data (prod):</strong> Apache Kafka + Spark + HDFS (Architecture Lambda)</div>
        </div>
      </div>
    </div>
  )
}
