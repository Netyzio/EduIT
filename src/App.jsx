import { Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './lib/AuthContext'
import Auth from './pages/Auth'

function Home() {
    const { user, signOut } = useAuth()
    return (
        <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
            <h1>EduIT</h1>
            {user ? (
                <>
                    <p>Logged in as {user.email}</p>
                    <button onClick={signOut}>Log out</button>
                </>
            ) : (
                <Link to="/auth">Log in / Sign up</Link>
            )}
        </div>
    )
}

export default function App() {
    const { loading } = useAuth()
    if (loading) return <p>Loading...</p>

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
        </Routes>
    )
}