import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import RecommendationPage from './pages/RecommendationPage'
import FilieresPage from './pages/FilieresPage'
import FiliereDetailPage from './pages/FiliereDetailPage'
import RetourPage from './pages/RetourPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Header />
        <main className="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profil" element={<ProfilePage />} />
            <Route path="/recommandations" element={<RecommendationPage />} />
            <Route path="/filieres" element={<FilieresPage />} />
            <Route path="/filieres/:id" element={<FiliereDetailPage />} />
            <Route path="/retours" element={<RetourPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>SRSI — Systeme de Recommandation Scolaire Intelligent — Lubumbashi, RDC</p>
          <p>Memoire de fin d'etudes — Genie Logiciel — Universite de Lubumbashi — 2025-2026</p>
        </footer>
      </div>
    </AuthProvider>
  )
}
