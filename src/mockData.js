export const institutions = [
  { id: 1, nom: "Universite de Lubumbashi (UNILU)", type: "publique" },
  { id: 2, nom: "Institut Superieur Pedagogique (ISP)", type: "publique" },
  { id: 3, nom: "Institut Superieur de Techniques Medicales (ISTM)", type: "publique" },
  { id: 4, nom: "Institut Superieur de Commerce (ISC)", type: "publique" },
  { id: 5, nom: "Universite Protestante de Lubumbashi", type: "privee" },
]

export const domaines = [
  { id: 1, nom: "Sciences de l'ingenieur" },
  { id: 2, nom: "Sciences economiques" },
  { id: 3, nom: "Sciences de la sante" },
  { id: 4, nom: "Sciences humaines et sociales" },
  { id: 5, nom: "Sciences exactes" },
  { id: 6, nom: "Droit" },
]

export const filieres = [
  {
    id: 1, nom: "Genie Logiciel", institution_id: 1, domaine_id: 1, duree: 5, taux_reussite: 58,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences de l'ingenieur",
    description: "Formation en conception, developpement et maintenance de systemes logiciels. Couvre la programmation, les algorithmes, les bases de donnees, le genie logiciel, l'intelligence artificielle et le developpement web et mobile.",
    prerequis: "Mathematiques solides, Physique, Logique et raisonnement, Anglais technique",
    debouches: "Developpeur logiciel, Architecte systeme, Chef de projet IT, Data scientist, Consultant informatique, Entrepreneur tech",
    programme: "Algorithmique, Programmation (Python, Java, C++), Bases de donnees, Reseaux, Intelligence artificielle, Genie logiciel, Developpement web, Securite informatique",
  },
  {
    id: 2, nom: "Genie Civil", institution_id: 1, domaine_id: 1, duree: 5, taux_reussite: 52,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences de l'ingenieur",
    description: "Formation en conception et realisation d'ouvrages de genie civil : batiments, ponts, routes, barrages. Inclut la resistance des materiaux, la mecanique des sols et la gestion de projets.",
    prerequis: "Mathematiques excellentes, Physique solide, Dessin technique",
    debouches: "Ingenieur civil, Chef de chantier, Bureau d'etudes, Urbaniste, Expert en batiment",
    programme: "Resistance des materiaux, Mecanique des sols, Beton arme, Topographie, Hydraulique, Gestion de projet",
  },
  {
    id: 3, nom: "Genie Electrique", institution_id: 1, domaine_id: 1, duree: 5, taux_reussite: 48,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences de l'ingenieur",
    description: "Formation en systemes electriques et electroniques : circuits, automatique, electrotechnique, telecommunications et energies renouvelables.",
    prerequis: "Mathematiques excellentes, Physique excellente, Electronique de base",
    debouches: "Ingenieur electrique, Technicien telecom, Ingenieur energies renouvelables, Automaticien",
    programme: "Circuits electriques, Electronique analogique et numerique, Automatique, Electrotechnique, Telecommunications",
  },
  {
    id: 4, nom: "Medecine Generale", institution_id: 1, domaine_id: 3, duree: 7, taux_reussite: 42,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences de la sante",
    description: "Formation medicale complete preparant a l'exercice de la medecine. Couvre l'anatomie, la physiologie, la pathologie, la pharmacologie et les stages cliniques.",
    prerequis: "Biologie excellente, Chimie excellente, Physique solide, Grande capacite de memorisation",
    debouches: "Medecin generaliste, Specialiste medical, Chercheur en sante, Medecin de sante publique",
    programme: "Anatomie, Physiologie, Biochimie, Pharmacologie, Pathologie, Stages cliniques, Chirurgie, Pediatrie",
  },
  {
    id: 5, nom: "Sciences Economiques et de Gestion", institution_id: 1, domaine_id: 2, duree: 5, taux_reussite: 55,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences economiques",
    description: "Formation en analyse economique, gestion d'entreprise, comptabilite, finance et marketing dans le contexte congolais et international.",
    prerequis: "Mathematiques de base, Culture generale, Capacite d'analyse",
    debouches: "Economiste, Gestionnaire, Comptable, Analyste financier, Banquier, Consultant",
    programme: "Microeconomie, Macroeconomie, Comptabilite, Finance, Marketing, GRH, Statistiques",
  },
  {
    id: 6, nom: "Droit", institution_id: 1, domaine_id: 6, duree: 5, taux_reussite: 50,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Droit",
    description: "Formation juridique complete couvrant le droit civil, penal, constitutionnel, commercial et international en RDC.",
    prerequis: "Francais maitrise, Culture generale solide, Capacite d'argumentation et de redaction",
    debouches: "Avocat, Magistrat, Juriste d'entreprise, Notaire, Conseiller juridique, Diplomate",
    programme: "Droit civil, Droit penal, Droit constitutionnel, Droit commercial, Droit international",
  },
  {
    id: 7, nom: "Psychologie", institution_id: 1, domaine_id: 4, duree: 5, taux_reussite: 62,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences humaines et sociales",
    description: "Formation en psychologie clinique, sociale et du developpement. Metiers de l'accompagnement psychologique.",
    prerequis: "Culture generale, Empathie, Capacite d'ecoute, Bonne expression ecrite",
    debouches: "Psychologue clinicien, Conseiller en orientation, Psychologue du travail, Chercheur",
    programme: "Psychologie generale, clinique, sociale, du developpement, Statistiques, Methodologie",
  },
  {
    id: 8, nom: "Sciences Informatiques", institution_id: 1, domaine_id: 1, duree: 5, taux_reussite: 54,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences de l'ingenieur",
    description: "Formation fondamentale en informatique : theorie de l'information, reseaux, systemes d'exploitation, programmation.",
    prerequis: "Mathematiques solides, Logique, Anglais technique",
    debouches: "Administrateur systeme, Ingenieur reseaux, Developpeur, Analyste securite, Consultant IT",
    programme: "Programmation, Reseaux, Systemes d'exploitation, Bases de donnees, Securite, Architecture",
  },
  {
    id: 9, nom: "Mathematiques", institution_id: 1, domaine_id: 5, duree: 5, taux_reussite: 40,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences exactes",
    description: "Formation en mathematiques pures et appliquees : algebre, analyse, probabilites, statistiques, optimisation.",
    prerequis: "Mathematiques excellentes, Capacite d'abstraction, Rigueur intellectuelle",
    debouches: "Enseignant, Chercheur, Actuaire, Data analyst, Ingenieur financier",
    programme: "Algebre, Analyse, Topologie, Probabilites, Statistiques, Optimisation, Modelisation",
  },
  {
    id: 10, nom: "Pedagogie Appliquee", institution_id: 2, domaine_id: 4, duree: 5, taux_reussite: 65,
    institution_nom: "Institut Superieur Pedagogique (ISP)", domaine_nom: "Sciences humaines et sociales",
    description: "Formation en sciences de l'education et didactique pour former les enseignants du secondaire.",
    prerequis: "Culture generale, Patience, Aptitude a la communication, Vocation pour l'enseignement",
    debouches: "Enseignant du secondaire, Inspecteur scolaire, Conseiller pedagogique, Formateur",
    programme: "Didactique generale, Psychologie de l'education, Methodologie, Stages pratiques",
  },
  {
    id: 11, nom: "Techniques Medicales", institution_id: 3, domaine_id: 3, duree: 4, taux_reussite: 60,
    institution_nom: "Institut Superieur de Techniques Medicales (ISTM)", domaine_nom: "Sciences de la sante",
    description: "Formation en soins infirmiers et techniques medicales : soins de base, laboratoire, imagerie medicale.",
    prerequis: "Biologie, Chimie, Sens du service, Resistance au stress",
    debouches: "Infirmier, Technicien de laboratoire, Technicien en imagerie, Sage-femme",
    programme: "Anatomie, Soins infirmiers, Techniques de laboratoire, Pharmacologie, Sante publique",
  },
  {
    id: 12, nom: "Sciences Commerciales", institution_id: 4, domaine_id: 2, duree: 5, taux_reussite: 58,
    institution_nom: "Institut Superieur de Commerce (ISC)", domaine_nom: "Sciences economiques",
    description: "Formation en commerce, marketing, gestion commerciale et entrepreneuriat dans le contexte congolais.",
    prerequis: "Mathematiques de base, Sens du commerce, Communication, Anglais",
    debouches: "Commercial, Responsable marketing, Chef d'entreprise, Import-export",
    programme: "Marketing, Comptabilite, Gestion commerciale, Droit commercial, Entrepreneuriat",
  },
  {
    id: 13, nom: "Biologie", institution_id: 1, domaine_id: 5, duree: 5, taux_reussite: 50,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences exactes",
    description: "Formation en sciences biologiques : biologie cellulaire, genetique, ecologie, microbiologie, biotechnologie.",
    prerequis: "Biologie excellente, Chimie solide, Rigueur experimentale",
    debouches: "Chercheur, Enseignant, Biologiste de laboratoire, Biotechnologue, Ecologue",
    programme: "Biologie cellulaire, Genetique, Ecologie, Microbiologie, Biochimie, Biotechnologie",
  },
  {
    id: 14, nom: "Relations Internationales", institution_id: 5, domaine_id: 4, duree: 5, taux_reussite: 56,
    institution_nom: "Universite Protestante de Lubumbashi", domaine_nom: "Sciences humaines et sociales",
    description: "Formation en diplomatie, geopolitique, droit international et cooperation internationale.",
    prerequis: "Culture generale excellente, Langues etrangeres, Sens de l'analyse politique",
    debouches: "Diplomate, Fonctionnaire international, Analyste politique, Consultant en cooperation",
    programme: "Relations internationales, Geopolitique, Droit international, Economie internationale, Langues",
  },
  {
    id: 15, nom: "Physique", institution_id: 1, domaine_id: 5, duree: 5, taux_reussite: 44,
    institution_nom: "Universite de Lubumbashi (UNILU)", domaine_nom: "Sciences exactes",
    description: "Formation en physique fondamentale et appliquee : mecanique, optique, electromagnetisme, physique quantique.",
    prerequis: "Mathematiques excellentes, Physique excellente, Rigueur experimentale",
    debouches: "Enseignant, Chercheur, Ingenieur, Technicien de laboratoire, Meteorologue",
    programme: "Mecanique, Optique, Electromagnetisme, Thermodynamique, Physique quantique",
  },
]

const commentaires = [
  { text: "La filiere est vraiment excellente, les cours sont bien structures et les profs competents.", sentiment: "positif", score: 0.85 },
  { text: "Je suis tres satisfait de mon choix. Les debouches sont reels et la formation est solide.", sentiment: "positif", score: 0.78 },
  { text: "Bonne filiere avec un bon encadrement. Les travaux pratiques sont enrichissants.", sentiment: "positif", score: 0.72 },
  { text: "Formation de qualite, les enseignants sont disponibles et passionnes.", sentiment: "positif", score: 0.80 },
  { text: "Super experience, j'ai beaucoup appris. Le programme est complet et moderne.", sentiment: "positif", score: 0.88 },
  { text: "Excellente formation qui m'a permis de trouver un stage facilement.", sentiment: "positif", score: 0.82 },
  { text: "La filiere est decevante, les profs sont souvent absents et le programme est obsolete.", sentiment: "negatif", score: -0.75 },
  { text: "Mauvaise organisation, manque de materiel et les debouches sont tres limites.", sentiment: "negatif", score: -0.68 },
  { text: "Je regrette mon choix. La formation ne correspond pas a la realite du terrain.", sentiment: "negatif", score: -0.72 },
  { text: "Tres decu par la qualite de l'enseignement. Les cours sont ennuyeux et theoriques.", sentiment: "negatif", score: -0.65 },
  { text: "La filiere est correcte dans l'ensemble. Certains cours sont bons, d'autres moins.", sentiment: "neutre", score: 0.05 },
  { text: "Formation moyenne, il y a du bon et du moins bon. Les debouches sont incertains.", sentiment: "neutre", score: -0.02 },
  { text: "C'est une filiere classique. Rien d'exceptionnel mais pas mauvaise non plus.", sentiment: "neutre", score: 0.08 },
  { text: "Les cours sont interessants et bien adaptes au marche du travail a Lubumbashi.", sentiment: "positif", score: 0.70 },
  { text: "Programme inadapte au marche, pas de pratique, manque d'equipement.", sentiment: "negatif", score: -0.80 },
]

const noms = [
  "Kalala P.", "Mbuyi S.", "Tshombe D.", "Ngoy G.", "Ilunga P.", "Kyungu A.",
  "Banza J.", "Mutombo C.", "Kasongo A.", "Nkulu D.", "Kabwe S.", "Mwenze R.",
  "Tshibangu C.", "Kapend S.", "Lunda E.", "Mpoy J.", "Kalenga B.", "Monga E.",
]

function seededRandom(seed) {
  let s = seed
  return function() {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const rand = seededRandom(42)

export const retours = []
for (let i = 0; i < 80; i++) {
  const c = commentaires[Math.floor(rand() * commentaires.length)]
  const fid = Math.floor(rand() * 15) + 1
  const isPositive = c.sentiment === "positif"
  const isNegative = c.sentiment === "negatif"
  retours.push({
    id: i + 1,
    user_nom: noms[Math.floor(rand() * noms.length)],
    filiere_id: fid,
    filiere_nom: filieres.find(f => f.id === fid)?.nom || "",
    type_retour: rand() > 0.85 ? "enseignant" : "etudiant",
    note_satisfaction: isPositive ? Math.floor(rand() * 2) + 4 : isNegative ? Math.floor(rand() * 2) + 1 : Math.floor(rand() * 3) + 2,
    note_qualite: isPositive ? Math.floor(rand() * 2) + 4 : isNegative ? Math.floor(rand() * 2) + 1 : Math.floor(rand() * 3) + 2,
    note_debouches: isPositive ? Math.floor(rand() * 2) + 4 : isNegative ? Math.floor(rand() * 2) + 1 : Math.floor(rand() * 3) + 2,
    note_adequation: isPositive ? Math.floor(rand() * 2) + 4 : isNegative ? Math.floor(rand() * 2) + 1 : Math.floor(rand() * 3) + 2,
    commentaire: c.text,
    sentiment_score: c.score,
    sentiment_label: c.sentiment,
    created_at: new Date(2026, Math.floor(rand() * 5), Math.floor(rand() * 28) + 1).toISOString(),
  })
}

export function getFilieresWithStats() {
  return filieres.map(f => {
    const fRetours = retours.filter(r => r.filiere_id === f.id)
    const nb = fRetours.length
    let score_moyen = null
    if (nb > 0) {
      score_moyen = Math.round(
        fRetours.reduce((s, r) => s + (r.note_satisfaction + r.note_qualite + r.note_debouches + r.note_adequation) / 4, 0) / nb * 100
      ) / 100
    }
    return { ...f, nb_retours: nb, score_moyen }
  })
}

export function getDashboard() {
  const filieresData = getFilieresWithStats()
  const positif = retours.filter(r => r.sentiment_label === "positif").length
  const negatif = retours.filter(r => r.sentiment_label === "negatif").length
  const neutre = retours.filter(r => r.sentiment_label === "neutre").length
  const avgSat = retours.reduce((s, r) => s + r.note_satisfaction, 0) / retours.length

  const topFilieres = filieresData
    .filter(f => f.score_moyen)
    .sort((a, b) => b.score_moyen - a.score_moyen)
    .slice(0, 10)
    .map(f => ({ id: f.id, nom: f.nom, institution: f.institution_nom, score: f.score_moyen, nb_retours: f.nb_retours }))

  return {
    total_users: 38, total_filieres: 15, total_retours: 80, total_enseignants: 5,
    avg_satisfaction: Math.round(avgSat * 100) / 100,
    top_filieres: topFilieres,
    sentiment_distribution: { positif, negatif, neutre, sans_analyse: 0 },
  }
}

// ===== SENTIMENT ANALYZER (French) =====
const positiveWords = new Set([
  "bien","bon","bonne","excellent","excellente","satisfait","recommande",
  "interessant","intéressant","qualité","formidable","utile","enrichissant",
  "passionnant","compétent","disponible","motivant","agréable","super","génial",
  "parfait","moderne","solide","professionnel","pratique","concret","dynamique",
  "performant","efficace","adapté","pertinent","riche","complet",
])
const negativeWords = new Set([
  "mal","mauvais","mauvaise","déçu","decu","difficile","insuffisant","absent",
  "nul","problème","probleme","manque","faible","ennuyeux","incompétent",
  "démotivant","regrette","décevant","decevant","pire","médiocre","mediocre",
  "catastrophe","échec","echec","abandonner","frustré","inutile","obsolete",
  "inadapté","inadapte","chaotique","surchargé","limité","limite","theorique",
])

export function analyzeSentiment(text) {
  if (!text || text.trim().length < 3) return { label: "neutre", score: 0 }
  const words = text.toLowerCase().replace(/[^\wàâäéèêëïîôùûüÿçœæ\s'-]/g, " ").split(/\s+/)
  let pos = 0, neg = 0
  for (const w of words) {
    if (positiveWords.has(w)) pos++
    if (negativeWords.has(w)) neg++
  }
  const total = pos + neg
  if (total === 0) return { label: "neutre", score: 0 }
  const score = Math.round(((pos - neg) / total) * 1000) / 1000
  const label = score > 0.15 ? "positif" : score < -0.15 ? "negatif" : "neutre"
  return { label, score }
}

// ===== RECOMMENDATION ENGINE =====
export function generateRecommendations(userProfile) {
  const filieresData = getFilieresWithStats()

  const results = filieresData.map(f => {
    // Content-based score
    const userKeywords = new Set()
    for (const i of (userProfile.interets || [])) {
      i.domaine.toLowerCase().split(/\s+/).forEach(w => { if (w.length > 3) userKeywords.add(w) })
    }
    for (const r of (userProfile.resultats || [])) {
      if (r.note >= 12) r.matiere.toLowerCase().split(/\s+/).forEach(w => { if (w.length > 3) userKeywords.add(w) })
    }
    if (userProfile.objectifs) {
      userProfile.objectifs.toLowerCase().split(/\s+/).forEach(w => { if (w.length > 3) userKeywords.add(w) })
    }

    const fText = `${f.nom} ${f.description} ${f.prerequis} ${f.debouches} ${f.domaine_nom}`.toLowerCase()
    const fWords = new Set(fText.split(/\s+/).filter(w => w.length > 3))
    const intersection = [...userKeywords].filter(w => fWords.has(w)).length
    const union = new Set([...userKeywords, ...fWords]).size
    const jaccard = union > 0 ? intersection / union : 0
    const scoreCb = Math.min(jaccard * 4 + 0.2, 1.0)

    // Collaborative filtering (based on average ratings)
    const fRetours = retours.filter(r => r.filiere_id === f.id)
    let scoreCf = 0.5
    if (fRetours.length > 0) {
      scoreCf = fRetours.reduce((s, r) => s + (r.note_satisfaction + r.note_qualite + r.note_debouches + r.note_adequation) / 4, 0) / fRetours.length / 5
    }

    // Sentiment score
    let scoreSa = 0.5
    const sentiments = fRetours.filter(r => r.sentiment_score != null)
    if (sentiments.length > 0) {
      const avg = sentiments.reduce((s, r) => s + r.sentiment_score, 0) / sentiments.length
      scoreSa = (avg + 1) / 2
    }

    // Weights
    const w1 = 0.35, w2 = 0.35, w3 = 0.3
    const scoreGlobal = w1 * scoreCf + w2 * scoreCb + w3 * scoreSa

    // Explanation
    const parts = []
    if (scoreCb > 0.5) parts.push(`Bonne correspondance avec votre profil (${Math.round(scoreCb * 100)}%)`)
    else parts.push(`Correspondance profil : ${Math.round(scoreCb * 100)}%`)
    if (scoreCf > 0.6) parts.push("Les etudiants evaluent positivement cette filiere")
    if (scoreSa > 0.6) parts.push("Retours utilisateurs majoritairement positifs")
    if (f.taux_reussite > 50) parts.push(`Taux de reussite : ${f.taux_reussite}%`)

    return {
      filiere_id: f.id, filiere_nom: f.nom, institution_nom: f.institution_nom,
      domaine_nom: f.domaine_nom, score_global: Math.round(scoreGlobal * 10000) / 10000,
      score_cf: Math.round(scoreCf * 10000) / 10000, score_cb: Math.round(scoreCb * 10000) / 10000,
      score_sentiment: Math.round(scoreSa * 10000) / 10000,
      explication: parts.join(" | "), taux_reussite: f.taux_reussite, nb_retours: f.nb_retours,
    }
  })

  results.sort((a, b) => b.score_global - a.score_global)
  return results.slice(0, 5).map((r, i) => ({ ...r, rang: i + 1 }))
}
