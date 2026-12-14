import { useEffect, useState } from 'react'
import { Lock, LogIn, Mail, Sparkles, User, UserPlus, X } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { supabasePublishableKey, supabaseUrl } from '../lib/supabaseClient'

export default function AuthModal({ fullPage = false }) {
  const {
    authModalOpen,
    closeAuthModal,
    isSupabaseConfigured,
    signInWithEmail,
    signUpWithEmail,
    signInWithMagicLink,
    signInWithGoogle,
  } = useAuth()

  const isVisible = fullPage || authModalOpen

  const [mode, setMode] = useState('signin') // 'signin' | 'signup' | 'magic'
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [googleEnabled, setGoogleEnabled] = useState(true)
  const [feedback, setFeedback] = useState({ type: '', text: '' })

  useEffect(() => {
    if (!isVisible || fullPage) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') closeAuthModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isVisible, fullPage, closeAuthModal])

  // Auto-detect whether Google OAuth is enabled in Supabase
  useEffect(() => {
    if (!isVisible || !isSupabaseConfigured) return undefined
    let active = true
    fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: supabasePublishableKey },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.external) {
          setGoogleEnabled(Boolean(data.external.google))
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [isVisible, isSupabaseConfigured])

  if (!isVisible) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback({ type: '', text: '' })

    const cleanEmail = email.trim()
    if (!cleanEmail) {
      setFeedback({ type: 'error', text: 'Please enter your email address.' })
      return
    }
    if (mode !== 'magic' && !password) {
      setFeedback({ type: 'error', text: 'Please enter your password.' })
      return
    }
    if (mode === 'signup' && password.length < 6) {
      setFeedback({ type: 'error', text: 'Password must be at least 6 characters.' })
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'magic') {
        const { error } = await signInWithMagicLink({ email: cleanEmail })
        if (error) {
          setFeedback({ type: 'error', text: error.message || 'Could not send sign-in link.' })
        } else {
          setFeedback({
            type: 'success',
            text: `Sign-in link sent to ${cleanEmail}. Open your inbox and click the link to enter.`,
          })
        }
      } else if (mode === 'signin') {
        const { error } = await signInWithEmail({ email: cleanEmail, password })
        if (error) {
          setFeedback({ type: 'error', text: error.message || 'Invalid login credentials.' })
        }
      } else {
        const { data, error } = await signUpWithEmail({
          fullName: fullName.trim() || cleanEmail.split('@')[0],
          email: cleanEmail,
          password,
        })
        if (error) {
          setFeedback({ type: 'error', text: error.message || 'Could not create account.' })
        } else if (!data?.session) {
          setFeedback({
            type: 'success',
            text: 'Account created! Check your inbox to confirm your email, then sign in.',
          })
        }
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogle = async () => {
    setFeedback({ type: '', text: '' })
    setSubmitting(true)
    const { error } = await signInWithGoogle()
    if (error) {
      setSubmitting(false)
      setFeedback({ type: 'error', text: error.message || 'Google sign-in could not start.' })
    }
  }

  return (
    <div
      className={fullPage ? 'mx-login-gate' : 'mx-modal-backdrop'}
      role={fullPage ? 'main' : 'dialog'}
      aria-modal={fullPage ? undefined : 'true'}
      aria-label="Sign in to Maab Tech Studio"
      onClick={(e) => {
        if (!fullPage && e.target === e.currentTarget) closeAuthModal()
      }}
      style={
        fullPage
          ? {
              minHeight: '100svh',
              width: '100%',
              background: 'var(--bg)',
              color: 'var(--text)',
              display: 'grid',
              placeItems: 'center',
              padding: 'clamp(1.25rem, 4vw, 2.5rem)',
            }
          : {
              position: 'fixed',
              inset: 0,
              zIndex: 96,
              background: 'rgba(20, 16, 14, 0.72)',
              backdropFilter: 'blur(8px)',
              display: 'grid',
              placeItems: 'center',
              padding: '1.25rem',
            }
      }
    >
      <div
        style={{
          position: 'relative',
          width: 'min(450px, 100%)',
          background: 'var(--surface)',
          color: 'var(--text)',
          border: '1px solid var(--border-strong)',
          borderRadius: '18px',
          padding: 'clamp(1.75rem, 4.5vw, 2.5rem)',
          boxShadow: fullPage
            ? '0 24px 64px rgba(28, 24, 21, 0.08)'
            : '0 28px 80px rgba(0, 0, 0, 0.35)',
        }}
      >
        {!fullPage ? (
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close sign in dialog"
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              border: '1px solid var(--border)',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text)',
            }}
          >
            <X size={16} />
          </button>
        ) : null}

        {fullPage ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.35rem',
              paddingBottom: '1.15rem',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <span className="mx-wordmark__emblem" aria-hidden="true">
              M
            </span>
            <span className="mx-wordmark__text">
              <span className="mx-wordmark__primary">MAAB</span>
              <span className="mx-wordmark__sub">Tech Studio</span>
            </span>
          </div>
        ) : (
          <span className="mx-eyebrow" style={{ marginBottom: '0.65rem' }}>
            Maab Tech Studio Account
          </span>
        )}

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.65rem, 3.2vw, 2rem)',
            fontWeight: 500,
            marginBottom: '0.35rem',
            lineHeight: 1.15,
          }}
        >
          {mode === 'signin'
            ? 'Sign In to Enter'
            : mode === 'signup'
              ? 'Create Your Account'
              : 'Email Sign-In Link'}
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '1.25rem' }}>
          {mode === 'signin'
            ? 'Verify with Google or email to enter Maab Tech Studio.'
            : mode === 'signup'
              ? 'Create a verified account to explore Maab Tech Studio.'
              : 'Enter your email and we will send a 1-click sign-in link.'}
        </p>

        {/* Mode Switcher */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.35rem',
            padding: '0.28rem',
            borderRadius: '10px',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            marginBottom: '1.1rem',
          }}
        >
          {[
            { id: 'signin', label: 'Sign In' },
            { id: 'signup', label: 'Sign Up' },
            { id: 'magic', label: 'Magic Link' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id)
                setFeedback({ type: '', text: '' })
              }}
              style={{
                padding: '0.45rem 0.5rem',
                borderRadius: '7px',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: mode === tab.id ? 'var(--text)' : 'transparent',
                color: mode === tab.id ? 'var(--bg)' : 'var(--muted)',
                transition: 'all 0.2s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {googleEnabled ? (
          <>
            <button
              type="button"
              onClick={handleGoogle}
              disabled={!isSupabaseConfigured || submitting}
              style={{
                width: '100%',
                padding: '0.82rem 1rem',
                borderRadius: '10px',
                border: '1px solid var(--border-strong)',
                background: '#ffffff',
                color: '#1c1815',
                fontWeight: 600,
                fontSize: '0.88rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.55rem',
                marginBottom: '0.9rem',
                cursor: submitting ? 'wait' : 'pointer',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.76-2.11-6.7-4.94H1.29v3.09A12 12 0 0 0 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.3 14.3a7.18 7.18 0 0 1 0-4.6V6.61H1.29a12 12 0 0 0 0 10.78l4.01-3.09Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4.01 3.09c.94-2.83 3.58-4.94 6.7-4.94Z"
                />
              </svg>
              <span>{submitting ? 'Connecting to Google...' : 'Continue with Google'}</span>
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                margin: '0.75rem 0 0.9rem',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              <span>or with email</span>
              <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>
          </>
        ) : null}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
          {mode === 'signup' ? (
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 500 }}>
              <span>Full Name</span>
              <div style={{ position: 'relative' }}>
                <User
                  size={15}
                  style={{
                    position: 'absolute',
                    left: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--muted)',
                  }}
                />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  required
                  style={{
                    width: '100%',
                    padding: '0.72rem 0.85rem 0.72rem 2.4rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg)',
                  }}
                />
              </div>
            </label>
          ) : null}

          <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 500 }}>
            <span>Email Address</span>
            <div style={{ position: 'relative' }}>
              <Mail
                size={15}
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--muted)',
                }}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                style={{
                  width: '100%',
                  padding: '0.72rem 0.85rem 0.72rem 2.4rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg)',
                }}
              />
            </div>
          </label>

          {mode !== 'magic' ? (
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 500 }}>
              <span>Password</span>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={15}
                  style={{
                    position: 'absolute',
                    left: '0.85rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--muted)',
                  }}
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  style={{
                    width: '100%',
                    padding: '0.72rem 0.85rem 0.72rem 2.4rem',
                    borderRadius: '10px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg)',
                  }}
                />
              </div>
            </label>
          ) : null}

          {feedback.text ? (
            <div
              role="alert"
              style={{
                padding: '0.7rem 0.85rem',
                borderRadius: '8px',
                fontSize: '0.82rem',
                background:
                  feedback.type === 'error'
                    ? 'rgba(185, 28, 28, 0.1)'
                    : 'rgba(22, 101, 52, 0.12)',
                color: feedback.type === 'error' ? '#991b1b' : '#166534',
                border:
                  feedback.type === 'error'
                    ? '1px solid rgba(185, 28, 28, 0.28)'
                    : '1px solid rgba(22, 101, 52, 0.28)',
              }}
            >
              {feedback.text}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting || !isSupabaseConfigured}
            className="mx-btn mx-btn--primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem' }}
          >
            {mode === 'signin' ? (
              <LogIn size={16} />
            ) : mode === 'signup' ? (
              <UserPlus size={16} />
            ) : (
              <Sparkles size={16} />
            )}
            <span>
              {submitting
                ? 'Please wait...'
                : mode === 'signin'
                  ? 'Sign In'
                  : mode === 'signup'
                    ? 'Create Account'
                    : 'Send 1-Click Sign-In Link'}
            </span>
          </button>
        </form>
      </div>
    </div>
  )
}
