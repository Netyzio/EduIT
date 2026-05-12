import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'
import PostCard from '../components/PostCard'

export default function Home({ activeCategory }) {
    const { user } = useAuth()
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [sort, setSort] = useState('new')

    const category = activeCategory || 'All'

    useEffect(() => {
        fetchPosts()
    }, [category, sort, user?.id])

    async function fetchPosts() {
        setLoading(true)

        let query = supabase
            .from('posts_with_counts')
            .select('*')

        if (category !== 'All') {
            query = query.eq('category', category)
        }

        if (sort === 'new') {
            query = query.order('created_at', { ascending: false })
        } else if (sort === 'top') {
            query = query.order('vote_count', { ascending: false })
        } else if (sort === 'comments') {
            query = query.order('comment_count', { ascending: false })
        }

        const { data, error } = await query.limit(50)

        if (!error && data) {
            if (user) {
                const postIds = data.map(p => p.id)
                const { data: votes } = await supabase
                    .from('votes')
                    .select('post_id, value')
                    .eq('user_id', user.id)
                    .in('post_id', postIds)

                const voteMap = {}
                votes?.forEach(v => { voteMap[v.post_id] = v.value })
                setPosts(data.map(p => ({ ...p, user_vote: voteMap[p.id] || 0 })))
            } else {
                setPosts(data)
            }
        }

        setLoading(false)
    }

    const username = user?.user_metadata?.username || user?.email?.split('@')[0]

    return (
        <div>
            {/* Hero banner */}
            <div className="hero-banner">
                <div className="hero-content">
                    <div className="hero-label">
                        {user ? `Welcome back, ${username}` : 'School Discussion Platform'}
                    </div>
                    <h1 className="hero-title">
                        {user
                            ? `What's happening in your community?`
                            : 'Ask, share, and learn together'}
                    </h1>
                    <div className="hero-sub">
                        {user
                            ? 'Browse the latest posts or start a new discussion.'
                            : 'Join EduIT to participate in discussions.'}
                    </div>
                </div>
                <div className="hero-action">
                    {user ? (
                        <Link to="/create" className="btn btn-primary">
                            ✏️ New Post
                        </Link>
                    ) : (
                        <Link to="/auth" className="btn btn-primary">
                            Join now →
                        </Link>
                    )}
                </div>
            </div>

            {/* Sort tabs */}
            <div className="sort-tabs">
                <button
                    className={`sort-tab ${sort === 'new' ? 'active' : ''}`}
                    onClick={() => setSort('new')}
                >
                    ✨ New
                </button>
                <button
                    className={`sort-tab ${sort === 'top' ? 'active' : ''}`}
                    onClick={() => setSort('top')}
                >
                    📈 Top
                </button>
                <button
                    className={`sort-tab ${sort === 'comments' ? 'active' : ''}`}
                    onClick={() => setSort('comments')}
                >
                    🔥 Most discussed
                </button>
            </div>

            {loading ? (
                <div className="loading-spinner">Loading posts…</div>
            ) : posts.length === 0 ? (
                <div className="empty-state">
                    <h3>No posts yet</h3>
                    <p>Be the first to start a discussion!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {posts.map(post => <PostCard key={post.id} post={post} />)}
                </div>
            )}
        </div>
    )
}
