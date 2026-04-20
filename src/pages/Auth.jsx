import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Auth() {
    const { signIn, signUp } = useAuth()
    const navigate = useNavigate()
    const [mode, setMode] = useState('login')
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
        <div className="auth-container">
            <h2>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
            <form onSubmit={handleSubmit}>
                {mode === 'signup' && (
                    <input
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />
                )}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                />
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? '...' : (mode === 'login' ? 'Log in' : 'Sign up')}
                </button>
            </form>
            {error && <p className="auth-error">{error}</p>}
            <div className="auth-switch">
                <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
                    {mode === 'login' ? 'Need an account? Sign up' : 'Have an account? Log in'}
                </button>
            </div>
        </div>
    )
}