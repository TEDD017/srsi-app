import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function FilieresPage() {
  const [filieres, setFilieres] = useState([])
  const [domaines, setDomaines] = useState([])
  const [institutions, setInstitutions] = useState([])
  const [filters, setFilters] = useState({ domaine_id: '', institution_id: '', search: '' })

  useEffect(() => {
    api.get('/filieres/domaines').then(r => setDomaines(r.data))
    api.get('/filieres/institutions').then(r => setInstitutions(r.data))
    loadFilieres()
  }, [])

  useEffect(() => {
    loadFilieres()
  }, [filters.domaine_id, filters.institution_id])

  const loadFilieres = async () => {
    const params = {}
    if (filters.domaine_id) params.domaine_id = filters.domaine_id
    if (filters.institution_id) params.institution_id = filters.institution_id
    if (filters.search) params.search = filters.search
    const res = await api.get('/filieres', { params })
    setFilieres(res.data)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    loadFilieres()
  }

  return (
    <div className="page">
      <h1 className="page-title">Explorer les filieres</h1>
      <p className="page-subtitle">{filieres.length} filieres disponibles a Lubumbashi</p>

      <div className="filters">
        <form onSubmit={handleSearch} className="filter-row">
          <input
            placeholder="Rechercher une filiere..."
            value={filters.search}
            onChange={e => setFilters({...filters, search: e.target.value})}
            className="filter-search"
          />
          <select
            value={filters.domaine_id}
            onChange={e => setFilters({...filters, domaine_id: e.target.value})}
          >
            <option value="">Tous les domaines</option>
            {domaines.map(d => <option key={d.id} value={d.id}>{d.nom}</option>)}
          </select>
          <select
            value={filters.institution_id}
            onChange={e => setFilters({...filters, institution_id: e.target.value})}
          >
            <option value="">Toutes les institutions</option>
            {institutions.map(i => <option key={i.id} value={i.id}>{i.nom}</option>)}
          </select>
          <button type="submit" className="btn btn-primary btn-sm">Rechercher</button>
        </form>
      </div>

      <div className="filieres-grid">
        {filieres.map(f => (
          <Link to={`/filieres/${f.id}`} key={f.id} className="filiere-card">
            <div className="filiere-card-header">
              <span className="filiere-card-domain">{f.domaine_nom}</span>
              {f.score_moyen && (
                <span className="filiere-card-score">{'★'} {f.score_moyen.toFixed(1)}</span>
              )}
            </div>
            <h3 className="filiere-card-name">{f.nom}</h3>
            <p className="filiere-card-inst">{f.institution_nom}</p>
            <p className="filiere-card-desc">{f.description?.substring(0, 120)}...</p>
            <div className="filiere-card-footer">
              <span>{f.duree} ans</span>
              {f.taux_reussite && <span>Reussite: {f.taux_reussite}%</span>}
              <span>{f.nb_retours} retours</span>
            </div>
          </Link>
        ))}
      </div>

      {filieres.length === 0 && (
        <div className="empty-state">
          <p>Aucune filiere trouvee avec ces criteres.</p>
        </div>
      )}
    </div>
  )
}
