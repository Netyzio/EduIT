import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const CATEGORIES = ['General', 'Questions', 'Resources', 'Projects', 'Off-topic']

export default function CreatePost() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [category, setCategory] = useState('General')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState(null)

    if (!user) {
        return <Navigate to="/auth" replace />
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError(null)
        setSubmitting(true)

        const { data, error: err } = await supabase.from('posts').insert({
            title: title.trim(),
            content: content.trim(),
            category,
            author_id: user.id
        }).select().single()

        if (err) {
            setError(err.message)
            setSubmitting(false)
        } else {
            navigate(`/post/${data.id}`)
        }
    }

    return (
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div className="card create-post-form">
                <h2>Create a post</h2>
                <p className="create-post-subtitle">Share something with your community</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                            id="category"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                        >
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            type="text"
                            placeholder="An interesting title…"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                            maxLength={200}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="content">Content</label>
                        <textarea
                            id="content"
                            placeholder="What's on your mind?"
                            value={content}
                            onChange={e => setContent(e.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="auth-error">{error}</p>}
                    <button type="submit" className="btn btn-navy form-submit-btn" disabled={submitting}>
                        {submitting ? 'Publishing…' : 'Publish post'}
                    </button>
                </form>
            </div>
        </div>
    )
}
