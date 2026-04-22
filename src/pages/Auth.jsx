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
        <div className="auth-wrapper">
            <div className="auth-container">
                <div className="auth-header">
                    <div className="auth-logo">
                        <div className="auth-logo-icon">E</div>
                        <span className="auth-logo-text">
                            eduit<span className="auth-logo-dot">.</span>
                        </span>
                    </div>
                    <div className="auth-title">
                        {mode === 'login' ? 'Welcome back' : 'Join EduIT'}
                    </div>
                    <div className="auth-subtitle">
                        {mode === 'login'
                            ? 'Sign in to your account to continue'
                            : 'Create your account and join the discussion'}
                    </div>
                </div>

                <div className="auth-body">
                    <form onSubmit={handleSubmit}>
                        {mode === 'signup' && (
                            <input
                                className="auth-input"
                                placeholder="Username"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                            />
                        )}
                        <input
                            className="auth-input"
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                        <input
                            className="auth-input"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />
                        <button type="submit" className="btn auth-submit" disabled={loading}>
                            {loading ? '…' : (mode === 'login' ? 'Sign in' : 'Create account')}
                        </button>
                    </form>

                    {error && <p className="auth-error">{error}</p>}

                    <div className="auth-switch">
                        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                        <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
                            {mode === 'login' ? 'Sign up' : 'Sign in'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
