import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Auth() {
    const { signIn, signUp } = useAuth()
    const navigate = useNavigate()
    const [mode, setMode] = useState('login') // 'login' or 'signup'
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setError(null)
        setLoading(true)

        const { error } = mode === 'login'
            ? await signIn(email, password)
            : await signUp(email, password, username)

        setLoading(false)
        if (error) setError(error.message)
        else navigate('/')
    }

    return (
        <div style={{ maxWidth: 400, margin: '40px auto', padding: 20, fontFamily: 'sans-serif' }}>
            <h2>{mode === 'login' ? 'Log in' : 'Sign up'}</h2>
            <form onSubmit={handleSubmit}>
                {mode === 'signup' && (
                    <input
                        placeholder="username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                        style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8 }}
                    />
                )}
                <input
                    type="email"
                    placeholder="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8 }}
                />
                <input
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                    style={{ display: 'block', width: '100%', marginBottom: 8, padding: 8 }}
                />
                <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
                    {loading ? '...' : (mode === 'login' ? 'Log in' : 'Sign up')}
                </button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <p style={{ marginTop: 16 }}>
                <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}>
                    {mode === 'login' ? 'Need an account? Sign up' : 'Have an account? Log in'}
                </button>
            </p>
        </div>
    )
}