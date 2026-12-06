import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5050/api'
const TOKEN_KEY = 'leave_token'
const USER_KEY = 'leave_user'

async function api(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`)
  }
  return data
}

function getSavedUser() {
  try {
    const saved = localStorage.getItem(USER_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

function App() {
  const [user, setUser] = useState(getSavedUser)
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [leaveForm, setLeaveForm] = useState({ startDate: '', endDate: '', reason: '' })
  const [leaves, setLeaves] = useState([])
  const [leaveBalance, setLeaveBalance] = useState(user?.leaveBalance ?? null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [updatingLeaveId, setUpdatingLeaveId] = useState('')

  const isManager = user?.role === 'MANAGER'

  const loadLeaves = useCallback(async () => {
    if (!user) return
    const data = await api(isManager ? '/leave/all' : '/leave/my')
    if (isManager) {
      setLeaves(data)
    } else {
      setLeaves(data.leaves)
      setLeaveBalance(data.leaveBalance)
    }
  }, [isManager, user])

  useEffect(() => {
    if (!user) return
    loadLeaves().catch((loadError) => setError(loadError.message))
  }, [loadLeaves, user])

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setUser(null)
    setLeaves([])
    setLeaveBalance(null)
    setError('')
    setNotice('')
  }

  const submitAuth = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)
    try {
      if (authMode === 'register') {
        await api('/auth/register', {
          method: 'POST',
          body: JSON.stringify(authForm),
        })
        setAuthMode('login')
        setAuthForm((current) => ({ ...current, password: '' }))
        setNotice('Account created. Sign in to continue.')
        return
      }

      const data = await api('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: authForm.email, password: authForm.password }),
      })
      const signedInUser = {
        name: data.name,
        role: data.role,
        leaveBalance: data.leaveBalance,
      }
      localStorage.setItem(TOKEN_KEY, data.token)
      localStorage.setItem(USER_KEY, JSON.stringify(signedInUser))
      setLeaveBalance(data.leaveBalance)
      setUser(signedInUser)
    } catch (authError) {
      setError(authError.message)
    } finally {
      setLoading(false)
    }
  }

  const submitLeave = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)
    try {
      await api('/leave/apply', {
        method: 'POST',
        body: JSON.stringify(leaveForm),
      })
      setLeaveForm({ startDate: '', endDate: '', reason: '' })
      setNotice('Your leave request has been submitted.')
      await loadLeaves()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (leaveId, status) => {
    setError('')
    setNotice('')
    setUpdatingLeaveId(leaveId)
    try {
      await api(`/leave/${leaveId}/${status}`, { method: 'PATCH' })
      setNotice(`Leave request ${status === 'approve' ? 'approved' : 'rejected'}.`)
      await loadLeaves()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setUpdatingLeaveId('')
    }
  }

  const stats = useMemo(() => ({
    pending: leaves.filter((leave) => leave.status === 'PENDING').length,
    approved: leaves.filter((leave) => leave.status === 'APPROVED').length,
    rejected: leaves.filter((leave) => leave.status === 'REJECTED').length,
  }), [leaves])

  if (!user) {
    return (
      <main className="auth-page">
        <section className="brand-panel">
          <div className="brand-mark">L</div>
          <h1>Leave<br />Management</h1>
          <p>Simple leave requests, clear approvals.</p>
        </section>
        <section className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Account options">
            <button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => { setAuthMode('login'); setError(''); setNotice('') }}>Sign in</button>
            <button type="button" className={authMode === 'register' ? 'active' : ''} onClick={() => { setAuthMode('register'); setError(''); setNotice('') }}>Register</button>
          </div>
          <h2>{authMode === 'login' ? 'Welcome back' : 'Create account'}</h2>
          {error && <div className="alert" role="alert">{error}</div>}
          {notice && <div className="notice" role="status">{notice}</div>}
          <form onSubmit={submitAuth}>
            {authMode === 'register' && (
              <label>
                Name
                <input autoComplete="name" value={authForm.name} onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })} required />
              </label>
            )}
            <label>
              Email
              <input type="email" autoComplete="email" value={authForm.email} onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })} required />
            </label>
            <label>
              Password
              <input type="password" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} value={authForm.password} onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })} required />
            </label>
            <button className="primary" disabled={loading}>{loading ? 'Please wait...' : authMode === 'login' ? 'Sign in' : 'Create account'}</button>
          </form>
        </section>
      </main>
    )
  }

  return (
    <div className="app-shell">
      <aside>
        <div className="brand"><div className="brand-mark small">L</div><span>Leave<br />Management</span></div>
        <nav>
          <button type="button" className="nav-active"><span aria-hidden="true">▦</span><span>Dashboard</span></button>
        </nav>
        <button type="button" className="logout" onClick={logout}><span aria-hidden="true">↪</span><span>Sign out</span></button>
      </aside>
      <main>
        <header>
          <div><p>Overview</p><h1>{isManager ? 'Manager dashboard' : 'My dashboard'}</h1></div>
          <div className="profile">
            <div className="avatar">{user.name?.charAt(0).toUpperCase() || '?'}</div>
            <div><strong>{user.name}</strong><span>{isManager ? 'Manager' : 'Employee'}</span></div>
          </div>
        </header>
        {error && <div className="alert" role="alert">{error}</div>}
        {notice && <div className="notice" role="status">{notice}</div>}
        <section className={`stats ${!isManager ? 'employee-stats' : ''}`} aria-label="Leave request summary">
          {!isManager && <article><span className="stat-icon blue">◷</span><div><strong>{leaveBalance ?? '—'}</strong><p>Days available</p></div></article>}
          <article><span className="stat-icon amber">◷</span><div><strong>{stats.pending}</strong><p>Pending</p></div></article>
          <article><span className="stat-icon green">✓</span><div><strong>{stats.approved}</strong><p>Approved</p></div></article>
          <article><span className="stat-icon red">×</span><div><strong>{stats.rejected}</strong><p>Rejected</p></div></article>
        </section>

        {!isManager && (
          <section className="request-card">
            <h2>Request leave</h2>
            <form className="leave-form" onSubmit={submitLeave}>
              <label>
                Start date
                <input type="date" value={leaveForm.startDate} onChange={(event) => setLeaveForm({ ...leaveForm, startDate: event.target.value })} required />
              </label>
              <label>
                End date
                <input type="date" min={leaveForm.startDate || undefined} value={leaveForm.endDate} onChange={(event) => setLeaveForm({ ...leaveForm, endDate: event.target.value })} required />
              </label>
              <label className="reason">
                Reason
                <textarea value={leaveForm.reason} onChange={(event) => setLeaveForm({ ...leaveForm, reason: event.target.value })} required />
              </label>
              <button className="primary" disabled={loading}>{loading ? 'Submitting...' : 'Submit request'}</button>
            </form>
          </section>
        )}

        <section className="table-card">
          <h2>{isManager ? 'All leave requests' : 'My leave requests'}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{isManager ? 'Employee' : 'Dates'}</th>
                  {isManager && <th>Email</th>}
                  <th>{isManager ? 'Dates' : 'Days'}</th>
                  <th>Reason</th>
                  <th>Status</th>
                  {isManager && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {leaves.length === 0 && <tr><td colSpan={isManager ? 6 : 4} className="empty">No leave requests found</td></tr>}
                {leaves.map((leave) => (
                  <tr key={leave._id}>
                    <td>{isManager ? leave.employee?.name || 'Unknown employee' : `${new Date(leave.startDate).toLocaleDateString()} – ${new Date(leave.endDate).toLocaleDateString()}`}</td>
                    {isManager && <td>{leave.employee?.email || '—'}</td>}
                    <td>{isManager ? `${new Date(leave.startDate).toLocaleDateString()} – ${new Date(leave.endDate).toLocaleDateString()}` : leave.days}</td>
                    <td>{leave.reason}</td>
                    <td><span className={`badge ${leave.status.toLowerCase()}`}>{leave.status.toLowerCase()}</span></td>
                    {isManager && (
                      <td className="actions">
                        {leave.status === 'PENDING' ? (
                          <>
                            <button className="approve" disabled={updatingLeaveId === leave._id} onClick={() => updateStatus(leave._id, 'approve')}>Approve</button>
                            <button className="reject" disabled={updatingLeaveId === leave._id} onClick={() => updateStatus(leave._id, 'reject')}>Reject</button>
                          </>
                        ) : '—'}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
