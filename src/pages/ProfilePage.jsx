import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../api'

export default function ProfilePage() {
  const { user } = useAuth()
  const [profil, setProfil] = useState({})
  const [resultats, setResultats] = useState([])
  const [interets, setInterets] = useState([])
  const [institutions, setInstitutions] = useState([])
  const [filieres, setFilieres] = useState([])
  const [newResultat, setNewResultat] = useState({ matiere: '', note: '' })
  const [newInteret, setNewInteret] = useState({ domaine: '', niveau: 3 })
  const [msg, setMsg] = useState('')

  useEffect(() => {
    loadProfil()
    api.get('/filieres/institutions').then(r => setInstitutions(r.data))
    api.get('/filieres').then(r => setFilieres(r.data))
  }, [])

  const loadProfil = async () => {
    const res = await api.get('/users/me/profil')
    setProfil(res.data.profil || {})
    setResultats(res.data.resultats || [])
    setInterets(res.data.interets || [])
  }

  const saveProfil = async () => {
    await api.put('/users/me/profil', profil)
    setMsg('Profil sauvegarde !')
    setTimeout(() => setMsg(''), 3000)
  }

  const addResultat = async () => {
    if (!newResultat.matiere || !newResultat.note) return
    const res = await api.post('/users/me/resultats', { matiere: newResultat.matiere, note: parseFloat(newResultat.note) })
    setResultats([...resultats, res.data])
    setNewResultat({ matiere: '', note: '' })
  }

  const deleteResultat = async (id) => {
    await api.delete(`/users/me/resultats/${id}`)
    setResultats(resultats.filter(r => r.id !== id))
  }

  const addInteret = async () => {
    if (!newInteret.domaine) return
    const res = await api.post('/users/me/interets', newInteret)
    setInterets([...interets, res.data])
    setNewInteret({ domaine: '', niveau: 3 })
  }

  const deleteInteret = async (id) => {
    await api.delete(`/users/me/interets/${id}`)
    setInterets(interets.filter(i => i.id !== id))
  }

  return (
    <div className="page">
      <h1 className="page-title">Mon Profil</h1>
      <p className="page-subtitle">Completez votre profil pour obtenir des recommandations personnalisees</p>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="profile-grid">
        <div className="card">
          <h2 className="card-title">Informations personnelles</h2>
          <div className="form-group">
            <label>Nom : {user?.nom}</label>
          </div>
          <div className="form-group">
            <label>Prenom : {user?.prenom}</label>
          </div>
          <div className="form-group">
            <label>Genre</label>
            <select value={profil.genre || ''} onChange={e => setProfil({...profil, genre: e.target.value})}>
              <option value="">Selectionnez</option>
              <option value="M">Masculin</option>
              <option value="F">Feminin</option>
            </select>
          </div>
          <div className="form-group">
            <label>Institution</label>
            <select value={profil.institution_id || ''} onChange={e => setProfil({...profil, institution_id: parseInt(e.target.value) || null})}>
              <option value="">Selectionnez</option>
              {institutions.map(i => <option key={i.id} value={i.id}>{i.nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Filiere actuelle (si applicable)</label>
            <select value={profil.filiere_id || ''} onChange={e => setProfil({...profil, filiere_id: parseInt(e.target.value) || null})}>
              <option value="">Aucune / Futur etudiant</option>
              {filieres.map(f => <option key={f.id} value={f.id}>{f.nom} - {f.institution_nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Annee d'etude</label>
            <select value={profil.annee_etude || ''} onChange={e => setProfil({...profil, annee_etude: parseInt(e.target.value) || null})}>
              <option value="">Selectionnez</option>
              {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n}e annee</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Objectifs professionnels</label>
            <textarea
              value={profil.objectifs || ''}
              onChange={e => setProfil({...profil, objectifs: e.target.value})}
              placeholder="Decrivez vos objectifs de carriere..."
              rows={3}
            />
          </div>
          <button onClick={saveProfil} className="btn btn-primary">Sauvegarder le profil</button>
        </div>

        <div className="card">
          <h2 className="card-title">Resultats academiques</h2>
          <p className="card-desc">Ajoutez vos notes pour ameliorer la precision des recommandations</p>

          <div className="items-list">
            {resultats.map(r => (
              <div key={r.id} className="item-row">
                <span className="item-name">{r.matiere}</span>
                <span className="item-value">{r.note}/20</span>
                <button onClick={() => deleteResultat(r.id)} className="btn-icon btn-icon-danger">✕</button>
              </div>
            ))}
          </div>

          <div className="form-row">
            <input
              placeholder="Matiere (ex: Mathematiques)"
              value={newResultat.matiere}
              onChange={e => setNewResultat({...newResultat, matiere: e.target.value})}
            />
            <input
              type="number"
              placeholder="Note /20"
              min="0" max="20" step="0.5"
              value={newResultat.note}
              onChange={e => setNewResultat({...newResultat, note: e.target.value})}
              style={{width: '100px'}}
            />
            <button onClick={addResultat} className="btn btn-primary btn-sm">Ajouter</button>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Centres d'interet</h2>
          <p className="card-desc">Indiquez vos domaines d'interet et votre niveau de passion (1-5)</p>

          <div className="items-list">
            {interets.map(i => (
              <div key={i.id} className="item-row">
                <span className="item-name">{i.domaine}</span>
                <span className="item-value">{'★'.repeat(i.niveau)}{'☆'.repeat(5 - i.niveau)}</span>
                <button onClick={() => deleteInteret(i.id)} className="btn-icon btn-icon-danger">✕</button>
              </div>
            ))}
          </div>

          <div className="form-row">
            <input
              placeholder="Domaine (ex: Programmation)"
              value={newInteret.domaine}
              onChange={e => setNewInteret({...newInteret, domaine: e.target.value})}
            />
            <select
              value={newInteret.niveau}
              onChange={e => setNewInteret({...newInteret, niveau: parseInt(e.target.value)})}
              style={{width: '80px'}}
            >
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <button onClick={addInteret} className="btn btn-primary btn-sm">Ajouter</button>
          </div>
        </div>
      </div>
    </div>
  )
}
