import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isSupabaseConfigured, STUDIO_OWNER_EMAIL, supabase } from '../lib/supabaseClient'
import { AuthContext } from './useAuth'

const INTRO_SEEN_KEY = 'maab_intro_seen_for'

function isSameUser(prev, next) {
  if (!prev && !next) return true
  if (!prev || !next) return false
  return prev.id === next.id && prev.email === next.email
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const userRef = useRef(null)
  const lastLoggedRef = useRef({ key: '', ts: 0 })
  const signedInLoggedRef = useRef(null)

  const isOwner = Boolean(
    user?.email && user.email.trim().toLowerCase() === STUDIO_OWNER_EMAIL
  )

  const logActivity = useCallback(
    async ({ eventType = 'page_view', pagePath = '/', detail = '' }, overrideUser = null) => {
      const targetUser = overrideUser || userRef.current
      if (!supabase || !targetUser) return

      // Deduplicate identical events within 15 seconds so scrolling/re-renders never spam requests
      const dedupeKey = `${targetUser.id}:${eventType}:${pagePath}:${detail}`
      const now = Date.now()
      if (lastLoggedRef.current.key === dedupeKey && now - lastLoggedRef.current.ts < 15000) {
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
    []
  )

  useEffect(() => {
    if (!supabase) return undefined

    let active = true

    const applySessionUser = (nextUser) => {
      userRef.current = nextUser
      setUser((prev) => (isSameUser(prev, nextUser) ? prev : nextUser))
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      const sessionUser = data?.session?.user || null
      applySessionUser(sessionUser)
      setLoading(false)

      // Strip OAuth #access_token hash cleanly so scrolling and routing stay spotless
      if (
        sessionUser &&
        typeof window !== 'undefined' &&
        (window.location.hash.includes('access_token=') ||
          window.location.search.includes('code='))
      ) {
        window.history.replaceState({}, document.title, window.location.pathname)
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      const nextUser = session?.user || null
      applySessionUser(nextUser)
      setLoading(false)

      if (
        nextUser &&
        typeof window !== 'undefined' &&
        (window.location.hash.includes('access_token=') ||
          window.location.search.includes('code='))
      ) {
        window.history.replaceState({}, document.title, window.location.pathname)
      }

      if (event === 'SIGNED_IN' && nextUser && signedInLoggedRef.current !== nextUser.id) {
        signedInLoggedRef.current = nextUser.id
        logActivity(
          {
            eventType: 'sign_in',
            pagePath: typeof window !== 'undefined' ? window.location.pathname : '/',
            detail: 'Signed into Maab Tech Studio',
          },
          nextUser
        )
      }

      if (event === 'SIGNED_OUT') {
        signedInLoggedRef.current = null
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
    try {
      window.sessionStorage.removeItem(INTRO_SEEN_KEY)
    } catch {
      // Ignore storage errors
    }
    signedInLoggedRef.current = null
    await supabase.auth.signOut()
    userRef.current = null
    setUser(null)
  }, [])

  const openAuthModal = useCallback(() => setAuthModalOpen(true), [])
  const closeAuthModal = useCallback(() => setAuthModalOpen(false), [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isOwner,
      isSupabaseConfigured,
      authModalOpen,
      openAuthModal,
      closeAuthModal,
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
      openAuthModal,
      closeAuthModal,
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
