import { Link } from 'react-router-dom'
import VoteButtons from './VoteButtons'
import { formatTimeAgo } from '../lib/utils'

const CATEGORY_COLORS = {
    General: '#0f2340',
    Questions: '#f39c1f',
    Resources: '#2dd4bf',
    Projects: '#8b5cf6',
    'Off-topic': '#ef4444',
}

const CATEGORY_ICONS = {
    General: 'G',
    Questions: '?',
    Resources: 'R',
    Projects: 'P',
    'Off-topic': 'O',
}

export default function PostCard({ post }) {
    const categoryColor = CATEGORY_COLORS[post.category] || '#64748b'
    const categoryIcon = CATEGORY_ICONS[post.category] || post.category?.[0] || '·'

    return (
        <article className="card post-card">
            <VoteButtons post={post} />
            <div className="post-body">
                <div className="post-meta">
                    {post.category && (
                        <>
                            <div
                                className="post-category-badge"
                                style={{ background: categoryColor }}
                            >
                                {categoryIcon}
                            </div>
                            <span className="post-category-name">{post.category}</span>
                            <span>•</span>
                        </>
                    )}
                    <span>u/{post.author_username || 'anonymous'}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(post.created_at)}</span>
                </div>
                <h3 className="post-title">
                    <Link to={`/post/${post.id}`}>{post.title}</Link>
                </h3>
                {post.content && (
                    <p className="post-excerpt">{post.content}</p>
                )}
                <div className="post-actions">
                    <Link to={`/post/${post.id}`} className="post-action-btn">
                        💬 {post.comment_count || 0} comments
                    </Link>
                    <button className="post-action-btn">↗ Share</button>
                    <button className="post-action-btn">🔖 Save</button>
                </div>
            </div>
        </article>
    )
}
