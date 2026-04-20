import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
            setLoading(false)
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })

        return () => subscription.unsubscribe()
    }, [])

    const value = {
        session,
        user: session?.user ?? null,
        loading,
        signUp: (email, password, username) =>
            supabase.auth.signUp({
                email,
                password,
                options: { data: { username } }
            }),
        signIn: (email, password) =>
            supabase.auth.signInWithPassword({ email, password }),
        signOut: () => supabase.auth.signOut()
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)