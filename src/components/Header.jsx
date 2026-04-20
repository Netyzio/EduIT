import { Link } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function Header() {
    const { user, signOut } = useAuth()
    const username = user?.user_metadata?.username || user?.email?.split('@')[0]

    return (
        <header className="header">
            <div className="header-inner">
                <Link to="/" className="header-logo">EduIT</Link>
                <div className="header-nav">
                    {user ? (
                        <div className="header-user">
                            <Link to="/create" className="btn btn-primary">+ New Post</Link>
                            <span className="header-username">{username}</span>
                            <button onClick={signOut} className="btn btn-ghost">Log out</button>
                        </div>
                    ) : (
                        <Link to="/auth" className="btn btn-primary">Log in</Link>
                    )}
                </div>
            </div>
        </header>
    )
}