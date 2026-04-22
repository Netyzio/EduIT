import { Routes, Route, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from './lib/AuthContext'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import CreatePost from './pages/CreatePost'
import Auth from './pages/Auth'

export default function App() {
    const { loading } = useAuth()
    const location = useLocation()
    const [activeCategory, setActiveCategory] = useState('All')

    if (loading) return <div className="loading-spinner">Loading...</div>

    const isAuth = location.pathname === '/auth'

    if (isAuth) {
        return (
            <div className="layout">
                <Header />
                <Routes>
                    <Route path="/auth" element={<Auth />} />
                </Routes>
            </div>
        )
    }

    const showCategoryFilter = location.pathname === '/'

    return (
        <div className="layout">
            <Header />
            <div className="content-shell">
                <Sidebar
                    activeCategory={activeCategory}
                    onCategoryChange={showCategoryFilter ? setActiveCategory : null}
                />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home activeCategory={activeCategory} setActiveCategory={setActiveCategory} />} />
                        <Route path="/post/:id" element={<PostDetail />} />
                        <Route path="/create" element={<CreatePost />} />
                        <Route path="/auth" element={<Auth />} />
                    </Routes>
                </main>
            </div>
        </div>
    )
}
