import { useState, useEffect } from 'react'
import StarRating from '../components/StarRating'
import api from '../api'

export default function RetourPage() {
  const [filieres, setFilieres] = useState([])
  const [form, setForm] = useState({
    filiere_id: '', note_satisfaction: 3, note_qualite: 3,
    note_debouches: 3, note_adequation: 3, commentaire: '',
  })
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [sentimentResult, setSentimentResult] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get('/filieres').then(r => setFilieres(r.data))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.filiere_id) { setError('Selectionnez une filiere'); return }
    setLoading(true)
    setError('')
    setMsg('')
    setSentimentResult(null)
    try {
      const res = await api.post('/retours', {
        ...form,
        filiere_id: parseInt(form.filiere_id),
      })
      setMsg('Retour soumis avec succes !')
      if (res.data.sentiment_label) {
        setSentimentResult({
          label: res.data.sentiment_label,
          score: res.data.sentiment_score,
        })
      }
      setForm({
        filiere_id: '', note_satisfaction: 3, note_qualite: 3,
        note_debouches: 3, note_adequation: 3, commentaire: '',
      })
    } catch (err) {
      setError(err.response?.data?.detail || 'Erreur lors de la soumission')
    }
    setLoading(false)
  }

  const sentimentEmoji = (label) => {
    if (label === 'positif') return '😊'
    if (label === 'negatif') return '😞'
    return '😐'
  }

  return (
    <div className="page">
      <h1 className="page-title">Soumettre un retour</h1>
      <p className="page-subtitle">Partagez votre experience pour aider les futurs etudiants</p>

      {msg && (
        <div className="alert alert-success">
          {msg}
          {sentimentResult && (
            <div className="sentiment-result">
              <span>Analyse de sentiment : {sentimentEmoji(sentimentResult.label)} <strong>{sentimentResult.label}</strong></span>
              <span> (score: {sentimentResult.score?.toFixed(2)})</span>
            </div>
          )}
        </div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card retour-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Filiere concernee *</label>
            <select value={form.filiere_id} onChange={e => setForm({...form, filiere_id: e.target.value})} required>
              <option value="">Selectionnez une filiere</option>
              {filieres.map(f => <option key={f.id} value={f.id}>{f.nom} — {f.institution_nom}</option>)}
            </select>
          </div>

          <div className="ratings-grid">
            <div className="rating-item">
              <label>Satisfaction globale</label>
              <StarRating value={form.note_satisfaction} onChange={v => setForm({...form, note_satisfaction: v})} />
            </div>
            <div className="rating-item">
              <label>Qualite de l'enseignement</label>
              <StarRating value={form.note_qualite} onChange={v => setForm({...form, note_qualite: v})} />
            </div>
            <div className="rating-item">
              <label>Debouches professionnels</label>
              <StarRating value={form.note_debouches} onChange={v => setForm({...form, note_debouches: v})} />
            </div>
            <div className="rating-item">
              <label>Adequation profil-filiere</label>
              <StarRating value={form.note_adequation} onChange={v => setForm({...form, note_adequation: v})} />
            </div>
          </div>

          <div className="form-group">
            <label>Votre commentaire (analyse par notre module NLP)</label>
            <textarea
              value={form.commentaire}
              onChange={e => setForm({...form, commentaire: e.target.value})}
              placeholder="Decrivez votre experience dans cette filiere. Les points forts, les points faibles, vos conseils pour les futurs etudiants..."
              rows={5}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Analyse et soumission...' : 'Soumettre mon retour'}
          </button>
        </form>
      </div>
    </div>
  )
}
