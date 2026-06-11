import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">SRSI</span>
          <span className="logo-sub">Lubumbashi</span>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Accueil</Link>
          <Link to="/filieres" className="nav-link">Filieres</Link>
          {user && (
            <>
              <Link to="/recommandations" className="nav-link nav-link-accent">Recommandations</Link>
              <Link to="/retours" className="nav-link">Retours</Link>
              <Link to="/dashboard" className="nav-link">Tableau de bord</Link>
            </>
          )}
        </nav>
        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <Link to="/profil" className="nav-link">
                <span className="user-avatar">{user.prenom[0]}{user.nom[0]}</span>
                {user.prenom}
              </Link>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Deconnexion</button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline btn-sm">Connexion</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Inscription</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
