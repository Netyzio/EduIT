import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

const CATEGORIES = [
    { name: 'All', color: '#64748b', icon: '★' },
    { name: 'General', color: '#0f2340', icon: 'G' },
    { name: 'Questions', color: '#f39c1f', icon: '?' },
    { name: 'Resources', color: '#2dd4bf', icon: 'R' },
    { name: 'Projects', color: '#8b5cf6', icon: 'P' },
    { name: 'Off-topic', color: '#ef4444', icon: 'O' },
]

export default function Sidebar({ activeCategory, onCategoryChange }) {
    const { user } = useAuth()
    const location = useLocation()

    return (
        <aside className="sidebar">
            <Link to="/" className={`sidebar-nav-item ${location.pathname === '/' ? 'active' : ''}`}>
                <span className="sidebar-nav-icon">🏠</span>
                Main feed
            </Link>
            <Link to="/create" className={`sidebar-nav-item ${location.pathname === '/create' ? 'active' : ''}`}>
                <span className="sidebar-nav-icon">✏️</span>
                New post
            </Link>

            {onCategoryChange && (
                <>
                    <div className="sidebar-section-title">Categories</div>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.name}
                            className={`sidebar-chip ${activeCategory === cat.name ? 'active' : ''}`}
                            onClick={() => onCategoryChange(cat.name)}
                        >
                            <div
                                className="sidebar-chip-dot"
                                style={{ background: cat.color }}
                            >
                                {cat.icon}
                            </div>
                            <span className="sidebar-chip-label">{cat.name}</span>
                        </button>
                    ))}
                </>
            )}

            <div className="sidebar-promo" style={{ marginTop: 20 }}>
                <div className="sidebar-promo-title">EduIT Forum</div>
                <div className="sidebar-promo-desc">
                    School discussion platform. Share knowledge, ask questions, collaborate.
                </div>
            </div>
        </aside>
    )
}
