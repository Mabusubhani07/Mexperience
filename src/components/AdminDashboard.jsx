import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Eye, Lock, Mail, RefreshCw, ShieldCheck, Users } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { STUDIO_OWNER_EMAIL, supabase } from '../lib/supabaseClient'

function formatTime(iso) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    return iso
  }
}

export default function AdminDashboard({ onBackHome }) {
  const { user, loading, isOwner, isSupabaseConfigured, openAuthModal, signOut } = useAuth()
  const [tab, setTab] = useState('visitors')
  const [activity, setActivity] = useState([])
  const [messages, setMessages] = useState([])
  const [fetching, setFetching] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const loadData = useCallback(async () => {
    if (!supabase || !isOwner) return
    setFetching(true)
    setErrorMsg('')
    try {
      const [actRes, msgRes] = await Promise.all([
        supabase
          .from('user_activity')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(250),
        supabase
          .from('contact_messages')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100),
      ])

      if (actRes.error) throw actRes.error
      if (msgRes.error) throw msgRes.error

      setActivity(actRes.data || [])
      setMessages(msgRes.data || [])
    } catch (err) {
      setErrorMsg(
        err?.message ||
          'Could not load records. Confirm you ran supabase/schema.sql in your Supabase SQL Editor.'
      )
    } finally {
      setFetching(false)
    }
  }, [isOwner])

  useEffect(() => {
    if (!supabase || !isOwner) return undefined
    let active = true

    Promise.all([
      supabase
        .from('user_activity')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(250),
      supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100),
    ])
      .then(([actRes, msgRes]) => {
        if (!active) return
        if (actRes.error) throw actRes.error
        if (msgRes.error) throw msgRes.error
        setActivity(actRes.data || [])
        setMessages(msgRes.data || [])
        setErrorMsg('')
      })
      .catch((err) => {
        if (!active) return
        setErrorMsg(
          err?.message ||
            'Could not load records. Confirm you ran supabase/schema.sql in your Supabase SQL Editor.'
        )
      })

    return () => {
      active = false
    }
  }, [isOwner])

  // Aggregate unique signed-in visitors and everything they viewed
  const visitorSummary = useMemo(() => {
    const map = new Map()
    for (const row of activity) {
      const key = row.email || row.user_id
      if (!map.has(key)) {
        map.set(key, {
          email: row.email,
          fullName: row.full_name || row.email,
          lastSeen: row.created_at,
          events: 0,
          pages: new Set(),
        })
      }
      const entry = map.get(key)
      entry.events += 1
      if (row.page_path) entry.pages.add(row.detail ? `${row.page_path} (${row.detail})` : row.page_path)
    }
    return Array.from(map.values())
  }, [activity])

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: 'var(--bg)',
          color: 'var(--text)',
        }}
      >
        Loading studio access...
      </div>
    )
  }

  if (!isOwner) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          background: 'var(--bg)',
          color: 'var(--text)',
        }}
      >
        <div
          style={{
            width: 'min(480px, 100%)',
            background: 'var(--surface)',
            border: '1px solid var(--border-strong)',
            borderRadius: '18px',
            padding: '2.25rem',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(166, 88, 48, 0.14)',
              color: 'var(--accent)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 1rem',
            }}
          >
            <Lock size={22} />
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
            Owner Access Only
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            {user
              ? `Signed in as ${user.email}. Only the studio owner (${STUDIO_OWNER_EMAIL}) can view signed-in visitor records and enquiries.`
              : `Sign in with the studio owner account (${STUDIO_OWNER_EMAIL}) to view who signed in, what they viewed, and contact enquiries.`}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {!user ? (
              <button type="button" className="mx-btn mx-btn--primary" onClick={openAuthModal}>
                <span>Owner Sign In</span>
              </button>
            ) : (
              <button type="button" className="mx-btn mx-btn--ghost" onClick={signOut}>
                <span>Sign Out</span>
              </button>
            )}
            <button type="button" className="mx-btn mx-btn--ghost" onClick={onBackHome}>
              <ArrowLeft size={15} />
              <span>Back to Website</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', padding: '2.25rem 0 4rem' }}>
      <div className="mx-container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingBottom: '1.4rem',
            borderBottom: '1px solid var(--border-strong)',
            marginBottom: '2rem',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent)', fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
              <ShieldCheck size={15} />
              <span>Private Owner Dashboard · {user.email}</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', marginTop: '0.35rem' }}>
              Maab Tech Studio — Visitors &amp; Enquiries
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button type="button" className="mx-btn mx-btn--ghost" onClick={loadData} disabled={fetching}>
              <RefreshCw size={15} />
              <span>{fetching ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button type="button" className="mx-btn mx-btn--primary" onClick={onBackHome}>
              <ArrowLeft size={15} />
              <span>Back to Site</span>
            </button>
          </div>
        </div>

        {!isSupabaseConfigured ? (
          <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(166,88,48,0.1)', marginBottom: '1.5rem' }}>
            Configure <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in Vercel to load live data.
          </div>
        ) : null}

        {errorMsg ? (
          <div
            style={{
              padding: '0.9rem 1.1rem',
              borderRadius: '10px',
              background: 'rgba(185, 28, 28, 0.1)',
              color: '#991b1b',
              border: '1px solid rgba(185, 28, 28, 0.28)',
              marginBottom: '1.5rem',
              fontSize: '0.88rem',
            }}
          >
            {errorMsg}
          </div>
        ) : null}

        {/* KPI Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1rem',
            marginBottom: '1.85rem',
          }}
        >
          {[
            { label: 'Signed-In People', value: visitorSummary.length, icon: Users },
            { label: 'Tracked Views & Events', value: activity.length, icon: Eye },
            { label: 'Contact Enquiries', value: messages.length, icon: Mail },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: '14px',
                padding: '1.25rem 1.4rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                <span>{label}</span>
                <Icon size={16} color="var(--accent)" />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 700, marginTop: '0.45rem' }}>
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {[
            { id: 'visitors', label: `Signed-In Users (${visitorSummary.length})` },
            { id: 'timeline', label: `Live Page & Sample Views (${activity.length})` },
            { id: 'messages', label: `Contact Inbox (${messages.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              style={{
                padding: '0.6rem 1.1rem',
                borderRadius: '999px',
                border: '1px solid var(--border-strong)',
                background: tab === t.id ? 'var(--text)' : 'var(--surface)',
                color: tab === t.id ? 'var(--bg)' : 'var(--text)',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Signed-In Visitors Summary */}
        {tab === 'visitors' ? (
          <div style={{ display: 'grid', gap: '0.9rem' }}>
            {visitorSummary.length === 0 ? (
              <p style={{ color: 'var(--muted)' }}>No signed-in visitor activity recorded yet.</p>
            ) : (
              visitorSummary.map((v) => (
                <div
                  key={v.email}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '14px',
                    padding: '1.2rem 1.35rem',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div>
                      <strong style={{ fontSize: '1rem' }}>{v.fullName}</strong>{' '}
                      <span style={{ color: 'var(--accent)', fontSize: '0.86rem' }}>({v.email})</span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      Last active: {formatTime(v.lastSeen)} · {v.events} events
                    </span>
                  </div>
                  <div style={{ marginTop: '0.7rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {Array.from(v.pages).map((p) => (
                      <span
                        key={p}
                        style={{
                          padding: '0.26rem 0.65rem',
                          borderRadius: '999px',
                          background: 'var(--bg)',
                          border: '1px solid var(--border)',
                          fontSize: '0.74rem',
                          color: 'var(--text)',
                        }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : null}

        {/* Tab 2: Detailed Chronological Activity Log */}
        {tab === 'timeline' ? (
          <div style={{ overflowX: 'auto', background: 'var(--surface)', borderRadius: '14px', border: '1px solid var(--border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--muted)', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  <th style={{ padding: '0.9rem 1rem' }}>Time (IST)</th>
                  <th style={{ padding: '0.9rem 1rem' }}>User</th>
                  <th style={{ padding: '0.9rem 1rem' }}>Action</th>
                  <th style={{ padding: '0.9rem 1rem' }}>Page / Section Viewed</th>
                </tr>
              </thead>
              <tbody>
                {activity.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ padding: '1.25rem', color: 'var(--muted)' }}>
                      No activity logged yet.
                    </td>
                  </tr>
                ) : (
                  activity.map((row) => (
                    <tr key={row.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.85rem 1rem', whiteSpace: 'nowrap', color: 'var(--muted)' }}>
                        {formatTime(row.created_at)}
                      </td>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <strong>{row.full_name || 'User'}</strong>
                        <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>{row.email}</div>
                      </td>
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--accent)', fontWeight: 600 }}>
                        {row.event_type}
                      </td>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <code>{row.page_path}</code>
                        {row.detail ? <span style={{ color: 'var(--muted)' }}> — {row.detail}</span> : null}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : null}

        {/* Tab 3: Contact Messages */}
        {tab === 'messages' ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {messages.length === 0 ? (
              <p style={{ color: 'var(--muted)' }}>No contact messages stored yet.</p>
            ) : (
              messages.map((m) => (
                <article
                  key={m.id}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '14px',
                    padding: '1.25rem 1.4rem',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <div>
                      <strong>{m.name}</strong> ·{' '}
                      <a href={`mailto:${m.email}`} style={{ color: 'var(--accent)' }}>
                        {m.email}
                      </a>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      {formatTime(m.created_at)}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '0.65rem' }}>
                    <strong>Service:</strong> {m.service} · <strong>Budget:</strong> {m.budget || 'Not specified'}
                  </div>
                  <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontSize: '0.92rem' }}>{m.description}</p>
                </article>
              ))
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}
