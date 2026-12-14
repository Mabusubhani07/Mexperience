import { useEffect, useState } from 'react'
import { Lock, LogIn, Mail, User, UserPlus, X } from 'lucide-react'
import { useAuth } from '../context/useAuth'

export default function AuthModal() {
  const {
    authModalOpen,
    closeAuthModal,
    isSupabaseConfigured,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
  } = useAuth()

  const [mode, setMode] = useState('signin')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', text: '' })

  useEffect(() => {
    if (!authModalOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') closeAuthModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [authModalOpen, closeAuthModal])

  if (!authModalOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback({ type: '', text: '' })

    const cleanEmail = email.trim()
    if (!cleanEmail || !password) {
      setFeedback({ type: 'error', text: 'Please enter both email and password.' })
      return
    }
    if (mode === 'signup' && password.length < 6) {
      setFeedback({ type: 'error', text: 'Password must be at least 6 characters.' })
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'signin') {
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
    const { error } = await signInWithGoogle()
    if (error) {
      setFeedback({ type: 'error', text: error.message || 'Google sign-in could not start.' })
    }
  }

  return (
    <div
      className="mx-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to Maab Tech Studio"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal()
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 96,
        background: 'rgba(20, 16, 14, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 'min(440px, 100%)',
          background: 'var(--surface)',
          color: 'var(--text)',
          border: '1px solid var(--border-strong)',
          borderRadius: '18px',
          padding: 'clamp(1.6rem, 4vw, 2.25rem)',
          boxShadow: '0 28px 80px rgba(0, 0, 0, 0.35)',
        }}
      >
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

        <span className="mx-eyebrow" style={{ marginBottom: '0.65rem' }}>
          Maab Tech Studio Account
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.75rem',
            fontWeight: 500,
            marginBottom: '0.35rem',
          }}
        >
          {mode === 'signin' ? 'Sign In' : 'Create Account'}
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: '1.35rem' }}>
          {mode === 'signin'
            ? 'Sign in with your verified account to continue.'
            : 'Create a real account to access Maab Tech Studio.'}
        </p>

        {!isSupabaseConfigured ? (
          <div
            style={{
              padding: '0.9rem 1rem',
              borderRadius: '10px',
              background: 'rgba(166, 88, 48, 0.1)',
              border: '1px solid rgba(166, 88, 48, 0.35)',
              fontSize: '0.82rem',
              color: 'var(--text)',
              marginBottom: '1rem',
              lineHeight: 1.55,
            }}
          >
            <strong>Setup required:</strong> Add <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> in your Vercel Environment Variables to activate
            live authentication.
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleGoogle}
          disabled={!isSupabaseConfigured || submitting}
          style={{
            width: '100%',
            padding: '0.78rem 1rem',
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
            marginBottom: '1rem',
            opacity: !isSupabaseConfigured ? 0.55 : 1,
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
          <span>Continue with Google</span>
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            margin: '0.85rem 0 1rem',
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
            {mode === 'signin' ? <LogIn size={16} /> : <UserPlus size={16} />}
            <span>
              {submitting
                ? 'Please wait...'
                : mode === 'signin'
                  ? 'Sign In'
                  : 'Create Account'}
            </span>
          </button>
        </form>

        <div
          style={{
            marginTop: '1.15rem',
            textAlign: 'center',
            fontSize: '0.84rem',
            color: 'var(--muted)',
          }}
        >
          {mode === 'signin' ? (
            <>
              New here?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup')
                  setFeedback({ type: '', text: '' })
                }}
                style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'underline' }}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signin')
                  setFeedback({ type: '', text: '' })
                }}
                style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'underline' }}
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
