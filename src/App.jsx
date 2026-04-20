import { Routes, Route } from 'react-router-dom'
import { useAuth } from './lib/AuthContext'
import Header from './components/Header'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import CreatePost from './pages/CreatePost'
import Auth from './pages/Auth'

export default function App() {
    const { loading } = useAuth()
    if (loading) return <div className="loading-spinner">Loading...</div>

    return (
        <div className="layout">
            <Header />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/post/:id" element={<PostDetail />} />
                    <Route path="/create" element={<CreatePost />} />
                    <Route path="/auth" element={<Auth />} />
                </Routes>
            </main>
        </div>
    )
}