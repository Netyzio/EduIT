import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'
import VoteButtons from '../components/VoteButtons'
import { formatTimeAgo } from '../lib/utils'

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

    if (loading) return <div className="loading-spinner">Loading...</div>
    if (!post) return <div className="empty-state"><h3>Post not found</h3></div>

    const isAuthor = user?.id === post.author_id

    return (
        <div>
            <div className="card post-detail">
                <div className="post-meta">
                    {post.category && (
                        <span className="post-category">{post.category}</span>
                    )}
                    <span>Posted by {post.author_username || 'anonymous'}</span>
                    <span>·</span>
                    <span>{formatTimeAgo(post.created_at)}</span>
                </div>
                <h1 className="post-title">{post.title}</h1>
                <div className="post-content">{post.content}</div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <VoteButtons post={post} />
                    {isAuthor && (
                        <button className="btn btn-danger" onClick={handleDelete}>
                            Delete post
                        </button>
                    )}
                </div>
            </div>

            <div className="card" style={{ marginTop: '16px', padding: '24px' }}>
                <div className="comments-section">
                    <h3 className="comments-header">
                        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
                    </h3>

                    {user ? (
                        <form className="comment-form" onSubmit={handleComment}>
                            <textarea
                                placeholder="Write a comment..."
                                value={newComment}
                                onChange={e => setNewComment(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn btn-primary" disabled={submitting}>
                                {submitting ? 'Posting...' : 'Post comment'}
                            </button>
                        </form>
                    ) : (
                        <p style={{ marginBottom: '16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            <a href="/auth">Log in</a> to comment.
                        </p>
                    )}

                    {comments.map(comment => (
                        <div key={comment.id} className="comment">
                            <div className="comment-meta">
                                <span className="comment-author">{comment.profiles?.username || 'anonymous'}</span>
                                <span>·</span>
                                <span>{formatTimeAgo(comment.created_at)}</span>
                            </div>
                            <div className="comment-body">{comment.content}</div>
                        </div>
                    ))}

                    {comments.length === 0 && (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            No comments yet. Be the first to share your thoughts!
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}