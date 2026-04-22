import { Link } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function Header() {
    const { user, signOut } = useAuth()
    const username = user?.user_metadata?.username || user?.email?.split('@')[0] || ''
    const initials = username.slice(0, 2).toUpperCase()

    return (
        <header className="header">
            <div className="header-inner">
                <Link to="/" className="header-logo">
                    <div className="logo-icon">E</div>
                    <span className="logo-text">eduit<span className="logo-dot">.</span></span>
                </Link>

                <div className="header-search">
                    <span className="header-search-icon">🔍</span>
                    <input placeholder="Search channels, posts, people…" />
                </div>

                <div className="header-actions">
                    {user ? (
                        <>
                            <span className="header-username">{username}</span>
                            <div className="header-divider" />
                            <Link to="/create" className="btn btn-primary">
                                + Create
                            </Link>
                            <button onClick={signOut} className="btn btn-ghost">
                                Log out
                            </button>
                            <div
                                className="header-avatar"
                                title={username}
                                style={{
                                    width: 34, height: 34, borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #f39c1f, #e74c3c)',
                                    border: '2px solid rgba(255,255,255,0.2)',
                                    color: '#0f2340', fontWeight: 700, fontSize: 12,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0,
                                }}
                            >
                                {initials || 'U'}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/auth" className="btn btn-secondary">Log in</Link>
                            <Link to="/auth" className="btn btn-primary">Sign up</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
