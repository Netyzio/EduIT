import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'
import PostCard from '../components/PostCard'

const CATEGORIES = ['All', 'General', 'Questions', 'Resources', 'Projects', 'Off-topic']

export default function Home() {
    const { user } = useAuth()
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [category, setCategory] = useState('All')
    const [sort, setSort] = useState('new')

    useEffect(() => {
        fetchPosts()
    }, [category, sort, user])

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
            // Fetch user votes if logged in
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

    return (
        <div>
            <div className="categories-bar">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`category-chip ${category === cat ? 'active' : ''}`}
                        onClick={() => setCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="sort-bar">
                <div className="sort-options">
                    <button
                        className={`btn ${sort === 'new' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => setSort('new')}
                    >
                        New
                    </button>
                    <button
                        className={`btn ${sort === 'top' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => setSort('top')}
                    >
                        Top
                    </button>
                    <button
                        className={`btn ${sort === 'comments' ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => setSort('comments')}
                    >
                        Most discussed
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="loading-spinner">Loading posts...</div>
            ) : posts.length === 0 ? (
                <div className="empty-state">
                    <h3>No posts yet</h3>
                    <p>Be the first to start a discussion!</p>
                </div>
            ) : (
                posts.map(post => <PostCard key={post.id} post={post} />)
            )}
        </div>
    )
}