import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'

export default function VoteButtons({ post }) {
    const { user } = useAuth()
    const [votes, setVotes] = useState(post.vote_count || 0)
    const [userVote, setUserVote] = useState(post.user_vote || 0)

    async function handleVote(direction) {
        if (!user) return

        const newVote = userVote === direction ? 0 : direction

        setVotes(votes - userVote + newVote)
        setUserVote(newVote)

        if (newVote === 0) {
            await supabase
                .from('votes')
                .delete()
                .eq('post_id', post.id)
                .eq('user_id', user.id)
        } else {
            await supabase
                .from('votes')
                .upsert({
                    post_id: post.id,
                    user_id: user.id,
                    value: newVote
                }, { onConflict: 'post_id,user_id' })
        }
    }

    return (
        <div className="post-votes">
            <button
                className={`vote-btn ${userVote === 1 ? 'active-up' : ''}`}
                onClick={() => handleVote(1)}
                title="Upvote"
            >
                ▲
            </button>
            <span className={`vote-count ${userVote === 1 ? 'up' : userVote === -1 ? 'down' : ''}`}>
                {votes}
            </span>
            <button
                className={`vote-btn ${userVote === -1 ? 'active-down' : ''}`}
                onClick={() => handleVote(-1)}
                title="Downvote"
            >
                ▼
            </button>
        </div>
    )
}
