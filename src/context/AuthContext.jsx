import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isSupabaseConfigured, STUDIO_OWNER_EMAIL, supabase } from '../lib/supabaseClient'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const lastLoggedRef = useRef({ key: '', ts: 0 })

  const isOwner = Boolean(
    user?.email && user.email.trim().toLowerCase() === STUDIO_OWNER_EMAIL
  )

  const logActivity = useCallback(
    async ({ eventType = 'page_view', pagePath = '/', detail = '' }, overrideUser = null) => {
      const targetUser = overrideUser || user
      if (!supabase || !targetUser) return

      // Deduplicate rapid identical events within 8 seconds
      const dedupeKey = `${targetUser.id}:${eventType}:${pagePath}:${detail}`
      const now = Date.now()
      if (lastLoggedRef.current.key === dedupeKey && now - lastLoggedRef.current.ts < 8000) {
        return
      }
      lastLoggedRef.current = { key: dedupeKey, ts: now }

      const fullName =
        targetUser.user_metadata?.full_name ||
        targetUser.user_metadata?.name ||
        targetUser.email?.split('@')[0] ||
        'Visitor'

      try {
        await supabase.from('user_activity').insert({
          user_id: targetUser.id,
          email: targetUser.email,
          full_name: fullName,
          event_type: eventType,
          page_path: pagePath,
          detail,
          user_agent: typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 240) : '',
        })
      } catch {
        // Silent fail so tracking never interrupts browsing
      }
    },
    [user]
  )

  useEffect(() => {
    if (!supabase) return undefined

    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      const sessionUser = data?.session?.user || null
      setUser(sessionUser)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      const nextUser = session?.user || null
      setUser(nextUser)
      if (event === 'SIGNED_IN' && nextUser) {
        logActivity(
          {
            eventType: 'sign_in',
            pagePath: typeof window !== 'undefined' ? window.location.pathname : '/',
            detail: 'Signed into Maab Tech Studio',
          },
          nextUser
        )
      }
    })

    return () => {
      active = false
      listener?.subscription?.unsubscribe()
    }
  }, [logActivity])

  const signInWithEmail = useCallback(async ({ email, password }) => {
    if (!supabase) {
      return { error: new Error('Supabase Auth is not configured yet in environment variables.') }
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (!error) setAuthModalOpen(false)
    return { data, error }
  }, [])

  const signUpWithEmail = useCallback(async ({ fullName, email, password }) => {
    if (!supabase) {
      return { error: new Error('Supabase Auth is not configured yet in environment variables.') }
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo:
          typeof window !== 'undefined' ? `${window.location.origin}/` : undefined,
      },
    })
    if (!error && data?.session) {
      setAuthModalOpen(false)
    }
    return { data, error }
  }, [])

  const signInWithMagicLink = useCallback(async ({ email }) => {
    if (!supabase) {
      return { error: new Error('Supabase Auth is not configured yet in environment variables.') }
    }
    return supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo:
          typeof window !== 'undefined' ? `${window.location.origin}/` : undefined,
      },
    })
  }, [])

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) {
      return { error: new Error('Supabase Auth is not configured yet in environment variables.') }
    }
    return supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    })
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isOwner,
      isSupabaseConfigured,
      authModalOpen,
      openAuthModal: () => setAuthModalOpen(true),
      closeAuthModal: () => setAuthModalOpen(false),
      signInWithEmail,
      signUpWithEmail,
      signInWithMagicLink,
      signInWithGoogle,
      signOut,
      logActivity,
    }),
    [
      user,
      loading,
      isOwner,
      authModalOpen,
      signInWithEmail,
      signUpWithEmail,
      signInWithMagicLink,
      signInWithGoogle,
      signOut,
      logActivity,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
