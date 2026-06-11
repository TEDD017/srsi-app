import {
  filieres, domaines, institutions, retours,
  getFilieresWithStats, getDashboard, generateRecommendations, analyzeSentiment
} from './mockData'

let currentUser = JSON.parse(localStorage.getItem('user') || 'null')
let userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}')
let userResultats = JSON.parse(localStorage.getItem('userResultats') || '[]')
let userInterets = JSON.parse(localStorage.getItem('userInterets') || '[]')
let userRetours = JSON.parse(localStorage.getItem('userRetours') || '[]')
let nextId = 100

function save() {
  localStorage.setItem('userProfile', JSON.stringify(userProfile))
  localStorage.setItem('userResultats', JSON.stringify(userResultats))
  localStorage.setItem('userInterets', JSON.stringify(userInterets))
  localStorage.setItem('userRetours', JSON.stringify(userRetours))
}

function ok(data) { return Promise.resolve({ data }) }
function err(msg, status = 400) { return Promise.reject({ response: { data: { detail: msg }, status } }) }

const api = {
  get(url) {
    if (url === '/filieres') return ok(getFilieresWithStats())
    if (url === '/filieres/domaines') return ok(domaines)
    if (url === '/filieres/institutions') return ok(institutions)
    if (url.match(/^\/filieres\/(\d+)\/retours$/)) {
      const fid = parseInt(url.match(/\/filieres\/(\d+)/)[1])
      const all = [...retours, ...userRetours].filter(r => r.filiere_id === fid)
      return ok(all.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)))
    }
    if (url.match(/^\/filieres\/(\d+)$/)) {
      const fid = parseInt(url.match(/\/filieres\/(\d+)/)[1])
      const f = getFilieresWithStats().find(f => f.id === fid)
      if (!f) return err('Filiere non trouvee', 404)
      const fRetours = [...retours, ...userRetours].filter(r => r.filiere_id === fid)
      const sentiments = fRetours.filter(r => r.sentiment_score != null)
      const sentimentMoyen = sentiments.length > 0
        ? Math.round(sentiments.reduce((s, r) => s + r.sentiment_score, 0) / sentiments.length * 100) / 100
        : null
      return ok({ ...f, nb_retours: fRetours.length, sentiment_moyen: sentimentMoyen })
    }
    if (url === '/users/me') return currentUser ? ok(currentUser) : err('Non connecte', 401)
    if (url === '/users/me/profil') {
      return ok({ profil: userProfile, resultats: userResultats, interets: userInterets })
    }
    if (url === '/recommendations') {
      const recs = generateRecommendations({ ...userProfile, resultats: userResultats, interets: userInterets })
      return ok(recs)
    }
    if (url === '/recommendations/dashboard') return ok(getDashboard())
    if (url === '/retours') {
      const all = [...retours, ...userRetours].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      return ok(all.slice(0, 50))
    }
    return ok({})
  },

  post(url, data) {
    if (url === '/users/login') {
      const demoUsers = {
        'etudiant@srsi.cd': { id: 1, email: 'etudiant@srsi.cd', nom: 'Mwamba', prenom: 'Jean', role: 'etudiant' },
        'enseignant@srsi.cd': { id: 2, email: 'enseignant@srsi.cd', nom: 'Kabila', prenom: 'Marie', role: 'enseignant' },
        'admin@srsi.cd': { id: 3, email: 'admin@srsi.cd', nom: 'Kasongo', prenom: 'Admin', role: 'admin' },
      }
      if (data.password === 'demo123' && demoUsers[data.email]) {
        currentUser = demoUsers[data.email]
        return ok({ access_token: 'mock-token-' + Date.now(), user: currentUser })
      }
      return err('Email ou mot de passe incorrect', 401)
    }
    if (url === '/users/register') {
      currentUser = { id: ++nextId, email: data.email, nom: data.nom, prenom: data.prenom, role: data.role || 'etudiant' }
      return ok({ access_token: 'mock-token-' + Date.now(), user: currentUser })
    }
    if (url === '/users/me/resultats') {
      const r = { id: ++nextId, matiere: data.matiere, note: data.note }
      userResultats.push(r); save()
      return ok(r)
    }
    if (url === '/users/me/interets') {
      const i = { id: ++nextId, domaine: data.domaine, niveau: data.niveau }
      userInterets.push(i); save()
      return ok(i)
    }
    if (url === '/retours') {
      const sentiment = analyzeSentiment(data.commentaire || '')
      const f = filieres.find(f => f.id === data.filiere_id)
      const r = {
        id: ++nextId,
        user_nom: currentUser ? `${currentUser.prenom} ${currentUser.nom[0]}.` : 'Anonyme',
        filiere_id: data.filiere_id,
        filiere_nom: f ? f.nom : '',
        type_retour: data.type_retour || 'etudiant',
        note_satisfaction: data.note_satisfaction,
        note_qualite: data.note_qualite,
        note_debouches: data.note_debouches,
        note_adequation: data.note_adequation,
        commentaire: data.commentaire,
        sentiment_score: sentiment.score,
        sentiment_label: sentiment.label,
        created_at: new Date().toISOString(),
      }
      userRetours.push(r); save()
      return ok({ id: r.id, message: 'Retour soumis avec succes', sentiment_label: sentiment.label, sentiment_score: sentiment.score })
    }
    return ok({})
  },

  put(url, data) {
    if (url === '/users/me/profil') {
      userProfile = { ...userProfile, ...data }; save()
      return ok({ message: 'Profil mis a jour' })
    }
    return ok({})
  },

  delete(url) {
    const rMatch = url.match(/\/users\/me\/resultats\/(\d+)/)
    if (rMatch) {
      userResultats = userResultats.filter(r => r.id !== parseInt(rMatch[1])); save()
      return ok({ message: 'Supprime' })
    }
    const iMatch = url.match(/\/users\/me\/interets\/(\d+)/)
    if (iMatch) {
      userInterets = userInterets.filter(i => i.id !== parseInt(iMatch[1])); save()
      return ok({ message: 'Supprime' })
    }
    return ok({})
  },
}

export default api
