import { Link } from 'react-router-dom'
import VoteButtons from './VoteButtons'
import { formatTimeAgo } from '../lib/utils'

export default function PostCard({ post }) {
    return (
        <div className="card post-card">
            <VoteButtons post={post} />
            <div className="post-body">
                <div className="post-meta">
                    {post.category && (
                        <span className="post-category">{post.category}</span>
                    )}
                    <span>Posted by {post.author_username || 'anonymous'}</span>
                    <span>·</span>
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
                </div>
            </div>
        </div>
    )
}