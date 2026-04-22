import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'
import VoteButtons from '../components/VoteButtons'
import { formatTimeAgo } from '../lib/utils'

const CATEGORY_COLORS = {
    General: '#0f2340',
    Questions: '#f39c1f',
    Resources: '#2dd4bf',
    Projects: '#8b5cf6',
    'Off-topic': '#ef4444',
}

export default function PostDetail() {
    const { id } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()
    const [post, setPost] = useState(null)
    const [comments, setComments] = useState([])
    const [newComment, setNewComment] = useState('')
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        fetchPost()
        fetchComments()
    }, [id])

    async function fetchPost() {
        const { data } = await supabase
            .from('posts_with_counts')
            .select('*')
            .eq('id', id)
            .single()

        if (data && user) {
            const { data: vote } = await supabase
                .from('votes')
                .select('value')
                .eq('post_id', id)
                .eq('user_id', user.id)
                .single()
            data.user_vote = vote?.value || 0
        }

        setPost(data)
        setLoading(false)
    }

    async function fetchComments() {
        const { data } = await supabase
            .from('comments')
            .select('*, profiles:author_id(username)')
            .eq('post_id', id)
            .order('created_at', { ascending: true })

        setComments(data || [])
    }

    async function handleComment(e) {
        e.preventDefault()
        if (!newComment.trim() || !user) return

        setSubmitting(true)
        const { error } = await supabase.from('comments').insert({
            post_id: id,
            author_id: user.id,
            content: newComment.trim()
        })

        if (!error) {
            setNewComment('')
            fetchComments()
        }
        setSubmitting(false)
    }

    async function handleDelete() {
        if (!confirm('Are you sure you want to delete this post?')) return
        await supabase.from('posts').delete().eq('id', id)
        navigate('/')
    }

    if (loading) return <div className="loading-spinner">Loading…</div>
    if (!post) return <div className="empty-state"><h3>Post not found</h3></div>

    const isAuthor = user?.id === post.author_id
    const categoryColor = CATEGORY_COLORS[post.category] || '#64748b'
    const username = user?.user_metadata?.username || user?.email?.split('@')[0]
    const commentAuthorInitials = (name) => (name || 'A').slice(0, 2).toUpperCase()

    return (
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
            <button className="back-btn" onClick={() => navigate('/')}>
                ← Back to feed
            </button>

            <div className="card post-detail">
                <div className="post-meta">
                    {post.category && (
                        <>
                            <div
                                className="post-category-badge"
                                style={{ background: categoryColor }}
                            >
                                {post.category[0]}
                            </div>
                            <span className="post-category-name">{post.category}</span>
                            <span>•</span>
                        </>
                    )}
                    <span>u/{post.author_username || 'anonymous'}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(post.created_at)}</span>
                </div>

                <h1 className="post-title">{post.title}</h1>
                <div className="post-content">{post.content}</div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
                    <VoteButtons post={post} />
                    {isAuthor && (
                        <button className="btn btn-danger" onClick={handleDelete}>
                            Delete post
                        </button>
                    )}
                </div>
            </div>

            <div className="card" style={{ marginTop: 14, padding: '20px 24px' }}>
                <div className="comments-section">
                    <div className="comments-header">
                        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
                    </div>

                    {user ? (
                        <div className="card comment-form-card">
                            <div className="comment-form-hint">
                                Replying as <strong>u/{username}</strong>
                            </div>
                            <form className="comment-form" onSubmit={handleComment}>
                                <textarea
                                    placeholder="Write a comment… (markdown supported)"
                                    value={newComment}
                                    onChange={e => setNewComment(e.target.value)}
                                    required
                                />
                                <div className="comment-form-footer">
                                    <button type="submit" className="btn btn-navy" disabled={submitting}>
                                        {submitting ? 'Posting…' : 'Post comment'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <p style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-muted)' }}>
                            <a href="/auth" style={{ color: 'var(--navy)', fontWeight: 600 }}>Log in</a> to join the discussion.
                        </p>
                    )}

                    {comments.map(comment => (
                        <div key={comment.id} className="comment">
                            <div className="comment-meta">
                                <div
                                    className="comment-avatar"
                                    style={{
                                        background: comment.profiles?.username
                                            ? 'var(--orange)'
                                            : '#64748b'
                                    }}
                                >
                                    {commentAuthorInitials(comment.profiles?.username || 'anon')}
                                </div>
                                <span className="comment-author">
                                    u/{comment.profiles?.username || 'anonymous'}
                                </span>
                                <span>•</span>
                                <span>{formatTimeAgo(comment.created_at)}</span>
                            </div>
                            <div className="comment-body">{comment.content}</div>
                        </div>
                    ))}

                    {comments.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: 14, padding: '8px 0' }}>
                            No comments yet. Be the first to share your thoughts!
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}
